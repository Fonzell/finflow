<script setup lang="ts">
import Header from './components/Header.vue'
</script>

<template>
  <Header />
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
main {
  display: flex;
  flex-grow: 1;
  flex-direction: column;
  width: 100%;
  max-width: var(--layout-max-width);
  padding: 24px;
  margin-inline: auto;
}

@media (max-width: 480px) {
  main {
    padding: 16px;
  }
}
</style>
