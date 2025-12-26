<template>
  <section class="panel" style="grid-column: 1 / -1;">
    <div class="flex">
      <h2 style="margin:0;">Manches et scores cumulés</h2>
      <span class="pill">Objectif: 0, fin de partie souvent à 100 pts</span>
      <div class="spacer"></div>
      <button class="ghost" @click="removeLastRound" :disabled="!rounds.length">Annuler la dernière manche</button>
    </div>

    <table class="rounds-table" v-if="rounds.length">
      <thead>
        <tr>
          <th>#</th>
          <th v-for="p in players" :key="'head-'+p.id">{{ p.name }}</th>
          <th>Total</th>
          <th>Termine</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(round, idx) in rounds" :key="round.id">
          <td>{{ idx + 1 }}</td>
          <td v-for="p in players" :key="round.id + '-' + p.id">
            <span :class="{'muted': round.scores[p.id] === undefined}">{{ round.scores[p.id] ?? '—' }}</span>
            <span v-if="round.doubledPlayer === p.id" class="tag highest" style="padding:2px 6px;margin-left:4px;">x2</span>
          </td>
          <td>{{ round.total }}</td>
          <td>{{ playerName(round.endingPlayerId) || '—' }}</td>
        </tr>
      </tbody>
    </table>
    <p v-else class="muted">Aucune manche enregistrée.</p>
  </section>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useSkyjoStore } from '../stores/skyjo';

const store = useSkyjoStore();
const { players, rounds } = storeToRefs(store);
const playerName = store.playerName;
const removeLastRound = () => store.removeLastRound();
</script>
