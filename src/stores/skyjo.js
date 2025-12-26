import { defineStore } from 'pinia';

const STORAGE_KEY = 'skyjo-counter';

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    console.warn('Impossible de charger le stockage local', err);
    return null;
  }
};

const persistState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Impossible d'enregistrer", err);
  }
};

const initial = loadState() || {};

export const useSkyjoStore = defineStore('skyjo', {
  state: () => ({
    players: initial.players ?? [],
    rounds: initial.rounds ?? [],
    history: initial.history ?? [],
    endingPlayerAppliesRule: initial.endingPlayerAppliesRule ?? true,
    limit: initial.limit ?? 100,
    gameOver: initial.gameOver ?? false,
    winners: initial.winners ?? [],
    firstToLimit: initial.firstToLimit ?? null,
  }),
  getters: {
    totalFor: (state) => (playerId) =>
      state.rounds.reduce((acc, round) => acc + (round.scores[playerId] ?? 0), 0),
    scoreSummary: (state) => {
      if (!state.players.length) {
        return { lowest: [], highest: [], lowestValue: 0, highestValue: 0 };
      }
      const totals = state.players.map((p) => ({
        id: p.id,
        total: state.rounds.reduce((acc, round) => acc + (round.scores[p.id] ?? 0), 0),
      }));
      const values = totals.map((t) => t.total);
      const lowestValue = Math.min(...values);
      const highestValue = Math.max(...values);
      return {
        lowest: totals.filter((t) => t.total === lowestValue).map((t) => t.id),
        highest: totals.filter((t) => t.total === highestValue).map((t) => t.id),
        lowestValue,
        highestValue,
      };
    },
    playerName: (state) => (id) => state.players.find((p) => p.id === id)?.name || '',
  },
  actions: {
    persist() {
      persistState({
        players: this.players,
        rounds: this.rounds,
        history: this.history,
        endingPlayerAppliesRule: this.endingPlayerAppliesRule,
        limit: this.limit,
        gameOver: this.gameOver,
        winners: this.winners,
        firstToLimit: this.firstToLimit,
      });
    },
    addHistory(title, detail) {
      this.history.unshift({ title, detail, time: Date.now() });
      if (this.history.length > 40) this.history.pop();
      this.persist();
    },
    addPlayer(name) {
      const trimmed = name.trim();
      if (!trimmed) return;
      this.players.push({ id: crypto.randomUUID(), name: trimmed });
      this.addHistory('Nouveau joueur', `${trimmed} rejoint la partie.`);
    },
    removePlayer(id) {
      const idx = this.players.findIndex((p) => p.id === id);
      if (idx === -1) return;
      const name = this.players[idx].name;
      this.players.splice(idx, 1);
      this.rounds.splice(0, this.rounds.length);
      this.gameOver = false;
      this.winners = [];
      this.firstToLimit = null;
      this.addHistory('Joueur retiré', `${name} et les manches ont été nettoyés.`);
      this.persist();
    },
    resetAll() {
      this.players = [];
      this.rounds = [];
      this.history = [];
      this.endingPlayerAppliesRule = true;
      this.gameOver = false;
      this.winners = [];
      this.firstToLimit = null;
      this.persist();
    },
    setDoubleRule(enabled) {
      this.endingPlayerAppliesRule = enabled;
      this.persist();
    },
    evaluateEndGame() {
      if (!this.players.length) return;
      const totals = this.players.map((p) => ({ id: p.id, total: this.totalFor(p.id) }));
      const reached = totals.filter((t) => t.total >= this.limit);
      if (!reached.length) {
        this.gameOver = false;
        this.winners = [];
        this.firstToLimit = null;
        this.persist();
        return;
      }
      this.gameOver = true;
      this.firstToLimit = reached[0].id;
      const lowestValue = Math.min(...totals.map((t) => t.total));
      this.winners = totals.filter((t) => t.total === lowestValue).map((t) => t.id);
      const winnersNames = this.winners.map((id) => this.playerName(id)).join(', ');
      const firstName = this.playerName(this.firstToLimit);
      this.addHistory('Fin de partie', `${firstName} a atteint ${this.limit}+. Gagnant(s): ${winnersNames}.`);
      this.persist();
    },
    addRound({ scores, endingPlayerId }) {
      if (this.gameOver) {
        alert('La partie est terminée. Réinitialisez pour recommencer.');
        return;
      }

      let doubledPlayer = null;
      if (this.endingPlayerAppliesRule && endingPlayerId) {
        const lowest = Math.min(...Object.values(scores));
        const endScore = scores[endingPlayerId];
        if (endScore > lowest) {
          scores[endingPlayerId] = endScore * 2;
          doubledPlayer = endingPlayerId;
        }
      }

      const total = Object.values(scores).reduce((a, b) => a + b, 0);
      this.rounds.push({
        id: crypto.randomUUID(),
        scores,
        total,
        endingPlayerId: endingPlayerId || null,
        doubledPlayer,
      });

      this.addHistory('Manche ajoutée', `Scores: ${this.players.map((p) => `${p.name} ${scores[p.id]}`).join(', ')}`);
      this.evaluateEndGame();
      this.persist();
    },
    removeLastRound() {
      if (!this.rounds.length) return;
      this.rounds.pop();
      this.addHistory('Manche annulée', `Suppression de la manche ${this.rounds.length + 1}`);
      this.evaluateEndGame();
      this.persist();
    },
  },
});
