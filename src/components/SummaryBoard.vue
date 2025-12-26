<template>
  <section class="panel">
    <h2>Résumé</h2>
    <div class="player-list">
      <div class="player-row" v-for="p in players" :key="'summary-'+p.id">
        <span class="name">{{ p.name }}</span>
        <span>Total</span>
        <span>{{ totalFor(p.id) }}</span>
        <span class="tag" :class="{'lowest': isLowest(p.id), 'highest': isHighest(p.id)}">
          {{ rankLabel(p.id) }}
        </span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useSkyjoStore } from '../stores/skyjo';

const store = useSkyjoStore();
const { players, scoreSummary } = storeToRefs(store);
const totalFor = store.totalFor;

const isLowest = (id) => scoreSummary.value.lowest.includes(id);
const isHighest = (id) => scoreSummary.value.highest.includes(id);

const rankLabel = (id) => {
  if (isLowest(id)) return 'En tête';
  if (isHighest(id)) return 'Dernier';
  return 'Milieu';
};
</script>
