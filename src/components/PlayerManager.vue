<template>
  <section class="panel">
    <div class="flex">
      <h2 style="margin:0;">Joueurs</h2>
      <span class="pill">Min. 2 joueurs</span>
      <div class="spacer"></div>
      <button class="ghost" @click="resetAll" :disabled="!players.length">Réinitialiser</button>
    </div>

    <div class="flex" style="margin: 12px 0;">
      <input v-model="newPlayer" placeholder="Nom du joueur" @keyup.enter="add" />
      <button @click="add" :disabled="!newPlayer.trim()">Ajouter</button>
    </div>

    <div class="player-list" v-if="players.length">
      <div class="player-row" v-for="player in players" :key="player.id">
        <span class="name">{{ player.name }}</span>
        <div class="flex" style="justify-content:flex-end; gap:6px;">
          <span class="tag lowest" v-if="isLowest(player.id)">+{{ scoreSummary.lowestValue }} le plus bas</span>
          <span class="tag highest" v-if="isHighest(player.id)">{{ scoreSummary.highestValue }} le plus haut</span>
        </div>
        <div style="text-align:right;">Total: {{ totalFor(player.id) }}</div>
        <button class="ghost" @click="remove(player.id)">Supprimer</button>
      </div>
    </div>
    <p v-else class="muted">Ajoutez vos joueurs pour commencer.</p>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useSkyjoStore } from '../stores/skyjo';

const store = useSkyjoStore();
const newPlayer = ref('');

const { players, scoreSummary } = storeToRefs(store);
const totalFor = store.totalFor;

const add = () => {
  store.addPlayer(newPlayer.value);
  newPlayer.value = '';
};

const remove = (id) => store.removePlayer(id);
const resetAll = () => store.resetAll();

const isLowest = (id) => scoreSummary.value.lowest.includes(id);
const isHighest = (id) => scoreSummary.value.highest.includes(id);
</script>
