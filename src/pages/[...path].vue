<script setup lang="ts">
import { SearchX } from '@lucide/vue'
import EmptyState from '@/components/ui/EmptyState.vue'

definePage({ meta: { title: 'Страница не найдена' } })
</script>

<template>
  <EmptyState
    :icon="SearchX"
    title="Страница не найдена"
    description="Вероятно, в адресе допущена опечатка."
    action-label="Перейти к обзору"
    action-to="/"
  />
</template>
