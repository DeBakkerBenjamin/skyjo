<template>
  <header>
    <h1>Compteur SKYJO</h1>
    <p class="muted">Suivez les scores, appliquez les règles et gardez l'historique des manches.</p>
  </header>

  <main>
    <GameStatus />
    <PlayerManager />
    <RoundForm />
    <RoundTable />
    <SummaryBoard />
    <RulesCard />
    <HistoryList />
  </main>
</template>

<script setup>
import GameStatus from './components/GameStatus.vue';
import PlayerManager from './components/PlayerManager.vue';
import RoundForm from './components/RoundForm.vue';
import RoundTable from './components/RoundTable.vue';
import SummaryBoard from './components/SummaryBoard.vue';
import RulesCard from './components/RulesCard.vue';
import HistoryList from './components/HistoryList.vue';
</script>
