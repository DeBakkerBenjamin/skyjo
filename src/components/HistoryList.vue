<template>
  <section class="panel">
    <h2>Historique</h2>
    <div class="history">
      <div v-for="entry in history" :key="entry.time" class="card" style="margin-bottom: 8px;">
        <div class="flex" style="margin-bottom:6px;">
          <strong>{{ entry.title }}</strong>
          <div class="spacer"></div>
          <span class="muted">{{ formatTime(entry.time) }}</span>
        </div>
        <div class="muted">{{ entry.detail }}</div>
      </div>
      <p v-if="!history.length" class="muted">Aucun évènement pour l'instant.</p>
    </div>
  </section>
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { useSkyjoStore } from '../stores/skyjo';

const { history } = storeToRefs(useSkyjoStore());

const formatTime = (timestamp) => new Date(timestamp).toLocaleTimeString();
</script>
