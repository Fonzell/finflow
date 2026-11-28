<script setup lang="ts">
import { SearchX, ArrowRight } from '@lucide/vue'
</script>

<template>
  <div class="wrapper">
    <section>
      <div class="icon">
        <SearchX :size="30" />
      </div>

      <h1>Страница не найдена</h1>
      <p>Вероятно, в адресе допущена опечатка.</p>

      <RouterLink to="/">
        <span>Перейти к обзору</span>
        <ArrowRight :size="16" />
      </RouterLink>
    </section>
  </div>
</template>

<style scoped>
.wrapper {
  flex-grow: 1;
  display: grid;
  place-items: center;
}

section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.icon {
  padding: 14px;
  border-radius: 12px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-accent);
}

h1 {
  margin-block: 10px 5px;
}

p {
  color: var(--color-text-secondary);
}

a {
  margin-top: 30px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  background-color: var(--color-primary);
  color: #ffffff;
  text-decoration: none;
  font-size: 1;
  font-weight: 500;
  transition: opacity 0.15s;
}

a:hover {
  opacity: 0.9;
}
</style>
