<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'

defineProps<{
  invalid?: boolean
}>()

defineExpose({
  focus: () => inputRef.value?.focus(),
})

const MAX_DIGITS = 12
const inputRef = useTemplateRef('input-ref')
const amount = defineModel<number | null>({ required: true })

const formattedValue = computed(() => {
  if (amount.value === null) return ''
  return String(amount.value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
})

function onInput(event: Event) {
  const inputEvent = event as InputEvent
  const input = inputEvent.target as HTMLInputElement
  const cursor = input.selectionStart ?? input.value.length

  const prevDigits = amount.value !== null ? String(amount.value) : ''
  let nextDigits = input.value.replace(/\D/g, '').slice(0, MAX_DIGITS)
  let digitsBefore = input.value.slice(0, cursor).replace(/\D/g, '').length

  if (nextDigits === prevDigits && nextDigits.length > 0) {
    if (inputEvent.inputType === 'deleteContentBackward' && digitsBefore > 0) {
      nextDigits = nextDigits.slice(0, digitsBefore - 1) + nextDigits.slice(digitsBefore)
      digitsBefore--
    } else if (
      inputEvent.inputType === 'deleteContentForward' &&
      digitsBefore < nextDigits.length
    ) {
      nextDigits = nextDigits.slice(0, digitsBefore) + nextDigits.slice(digitsBefore + 1)
    }
  }

  if (/[1-9]/.test(nextDigits)) {
    const leadingZeros = nextDigits.match(/^0+/)?.[0].length ?? 0
    if (leadingZeros > 0) {
      nextDigits = nextDigits.slice(leadingZeros)
      digitsBefore = Math.max(0, digitsBefore - leadingZeros)
    }
  }

  amount.value = nextDigits ? Number(nextDigits) : null

  const nextFormatted = nextDigits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  input.value = nextFormatted

  let pos = 0
  let count = 0
  while (pos < nextFormatted.length && count < digitsBefore) {
    if (/\d/.test(nextFormatted[pos]!)) count++
    pos++
  }
  input.setSelectionRange(pos, pos)
}
</script>

<template>
  <BaseInput
    ref="input-ref"
    type="text"
    inputmode="numeric"
    autocomplete="off"
    :model-value="formattedValue"
    :invalid="invalid"
    @input="onInput"
  />
</template>
