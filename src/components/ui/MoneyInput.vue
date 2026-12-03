<script setup lang="ts">
import { ref, watch } from 'vue'

const MAX_DIGITS = 12

const amount = defineModel<number | null>({ required: true })
const rawDigits = ref(amount.value !== null ? String(amount.value) : '')

function formatDigits(digits: string) {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

watch(amount, (newVal) => {
  const currentNum = rawDigits.value ? Number(rawDigits.value) : null
  if (newVal !== currentNum) {
    rawDigits.value = newVal !== null ? String(newVal) : ''
  }
})

function onInput(event: Event) {
  const inputEvent = event as InputEvent
  const input = inputEvent.target as HTMLInputElement
  const cursor = input.selectionStart ?? input.value.length

  const prevDigits = rawDigits.value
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

  rawDigits.value = nextDigits
  amount.value = nextDigits ? Number(nextDigits) : null

  const formatted = formatDigits(nextDigits)
  input.value = formatted

  let pos = 0
  let count = 0
  while (pos < formatted.length && count < digitsBefore) {
    if (/\d/.test(formatted[pos]!)) count++
    pos++
  }
  input.setSelectionRange(pos, pos)
}
</script>

<template>
  <input
    type="text"
    inputmode="numeric"
    autocomplete="off"
    :value="formatDigits(rawDigits)"
    @input="onInput"
  />
</template>
