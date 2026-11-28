<script setup lang="ts">
import { useColorMode } from '@vueuse/core'
import { Sun, Moon, Target, ChartNoAxesColumn } from '@lucide/vue'
import { watch } from 'vue'

const mode = useColorMode({
  attribute: 'data-theme',
  initialValue: 'dark',
  storageKey: 'finflow-theme',
})

const syncMetaThemeColor = () => {
  const bgColor = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-background')
    .trim()
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bgColor)
}

watch(mode, syncMetaThemeColor, { immediate: true, flush: 'post' })

const toggleTheme = () => {
  mode.value = mode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header>
    <div class="container">
      <RouterLink to="/" class="brand">
        <img src="/favicon.svg?url" alt="" width="22" height="22" />
        <span>FinFlow</span>
      </RouterLink>

      <nav aria-label="Основная навигация">
        <RouterLink to="/plan">
          <Target :size="15" />
          <span>Новый план</span>
        </RouterLink>
        <RouterLink to="/">
          <ChartNoAxesColumn :size="15" />
          <span>Обзор</span>
        </RouterLink>
      </nav>

      <button
        type="button"
        :aria-label="mode === 'dark' ? 'Светлая тема' : 'Темная тема'"
        @click="toggleTheme"
      >
        <Sun v-if="mode === 'dark'" :size="17" />
        <Moon v-else :size="17" />
      </button>
    </div>
  </header>
</template>

<style scoped>
header {
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-surface);
}

.container {
  max-width: var(--layout-max-width);
  margin: 0 auto;
  padding: 10px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--color-text-primary);
  font-weight: 600;
}

button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--color-text-secondary);
  transition:
    background-color 0.15s,
    color 0.15s;
}

button:hover {
  background: var(--color-surface-elevated);
  color: var(--color-text-primary);
  outline: var(--color-border);
}

nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

nav a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 6px;
  text-decoration: none;
  font-size: 0.875rem;
  white-space: nowrap;
  font-weight: 500;
  color: var(--color-text-secondary);
  transition:
    background-color 0.15s,
    color 0.15s;
}

nav a:hover {
  color: var(--color-text-primary);
  background-color: var(--color-surface-elevated);
}

nav a.router-link-exact-active {
  color: var(--color-text-primary);
  background-color: var(--color-surface-elevated);
}

@media (max-width: 480px) {
  .container {
    padding: 10px 16px;
    gap: 8px;
  }

  .brand {
    font-size: 0.9rem;
  }

  nav a {
    font-size: 0.8rem;
  }
}
</style>
