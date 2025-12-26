<template>
  <section class="panel" style="grid-column: 1 / -1; background: #ecfeff; border-color: #bae6fd;">
    <div class="flex" style="align-items: flex-start;">
      <div>
        <h2 style="color:#0ea5e9; margin:0 0 4px;">Etat de partie</h2>
        <p v-if="!gameOver" class="muted" style="margin:0;">Seuil de fin : {{ limit }} points. Le premier à l'atteindre perd, le total le plus bas gagne.</p>
        <p v-else class="muted" style="margin:0;">Partie terminée. Gagnant(s) : {{ winnerNames }}. Premier à {{ limit }}+ : {{ firstName || '—' }}.</p>
      </div>
      <div class="spacer"></div>
      <button class="ghost" @click="reset" v-if="gameOver">Nouvelle partie</button>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { useSkyjoStore } from '../stores/skyjo';

const store = useSkyjoStore();
const { limit, gameOver, winners, firstToLimit } = storeToRefs(store);

const winnerNames = computed(() => winners.value.map((id) => store.playerName(id)).join(', ') || '—');
const firstName = computed(() => store.playerName(firstToLimit.value));

const reset = () => store.resetAll();
</script>
