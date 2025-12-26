<template>
  <section class="panel">
    <div class="flex">
      <h2 style="margin:0;">Nouvelle manche</h2>
      <span class="pill badged" v-if="players.length"><span class="badge">{{ players.length }}</span> joueurs</span>
      <span v-if="gameOver" class="pill" style="background:#fee2e2; color:#b91c1c;">Partie terminée</span>
    </div>

    <div class="grid" style="margin-top: 10px;">
      <div class="card" v-for="player in players" :key="'round-' + player.id">
        <h3>{{ player.name }}</h3>
        <p class="muted" style="margin:0 0 6px;">Score de la manche (peut être négatif si cartes identiques).</p>
        <input type="number" v-model.number="roundInputs[player.id]" placeholder="Ex: 14" :disabled="gameOver" />
      </div>
    </div>

    <div class="flex" style="margin-top: 10px;">
      <div class="flex" style="gap:6px;">
        <label>
          <input type="checkbox" v-model="doubleRule" :disabled="gameOver" />
          Le joueur qui termine double si pas le plus bas
        </label>
      </div>
      <div class="spacer"></div>
      <select v-model="endingPlayerId" :disabled="gameOver">
        <option disabled value="">Joueur ayant retourné toutes les cartes</option>
        <option v-for="p in players" :key="'ending-'+p.id" :value="p.id">{{ p.name }}</option>
      </select>
      <button class="secondary" @click="addRound" :disabled="players.length < 2 || gameOver">Valider la manche</button>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useSkyjoStore } from '../stores/skyjo';

const store = useSkyjoStore();
const { players, endingPlayerAppliesRule, gameOver } = storeToRefs(store);

const roundInputs = reactive({});
const endingPlayerId = ref('');
const doubleRule = ref(endingPlayerAppliesRule.value);

watch(players, (list) => {
  list.forEach((p) => {
    if (!(p.id in roundInputs)) roundInputs[p.id] = '';
  });
  Object.keys(roundInputs).forEach((key) => {
    if (!list.some((p) => p.id === key)) delete roundInputs[key];
  });
}, { immediate: true });

watch(doubleRule, (value) => store.setDoubleRule(value));

const addRound = () => {
  if (players.value.length < 2 || gameOver.value) return;
  const scores = {};

  for (const player of players.value) {
    const value = Number(roundInputs[player.id]);
    if (!Number.isFinite(value)) {
      alert('Veuillez renseigner tous les scores de la manche.');
      return;
    }
    scores[player.id] = value;
  }

  store.addRound({ scores, endingPlayerId: endingPlayerId.value || null });
  players.value.forEach((p) => (roundInputs[p.id] = ''));
  endingPlayerId.value = '';
};
</script>
