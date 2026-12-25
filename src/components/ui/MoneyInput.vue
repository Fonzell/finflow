<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import { CURRENCY_SYMBOLS, type Currency } from '@/constants.ts'

defineOptions({ inheritAttrs: false })

defineExpose({ focus: () => inputRef.value?.focus() })

const { invalid, currency } = defineProps<{
  invalid?: boolean
  currency?: Currency
}>()

const MAX_DIGITS = 12
const inputRef = useTemplateRef('input')
const amount = defineModel<number | null>({ required: true })

const formattedValue = computed(() => {
  if (amount.value === null) return ''
  return String(amount.value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
})

const currencySymbol = computed(() => currency && CURRENCY_SYMBOLS[currency])

function setCursorByDigitIndex(input: HTMLInputElement, targetDigits: number) {
  for (let pos = 0, count = 0; pos <= input.value.length; pos++) {
    if (count === targetDigits) return input.setSelectionRange(pos, pos)
    if (/\d/.test(input.value[pos]!)) count++
  }
}

function onInput(event: Event) {
  const inputEvent = event as InputEvent
  const input = inputEvent.target as HTMLInputElement
  const cursor = input.selectionStart ?? input.value.length

  const prevDigits = amount.value != null ? String(amount.value) : ''
  const rawDigits = input.value.replace(/\D/g, '')
  let digitsBefore = input.value.slice(0, cursor).replace(/\D/g, '').length

  if (rawDigits.length > MAX_DIGITS && prevDigits.length >= MAX_DIGITS) {
    const insertedLength = input.value.length - formattedValue.value.length
    const prevCursor = Math.max(0, cursor - insertedLength)
    input.value = formattedValue.value
    return input.setSelectionRange(prevCursor, prevCursor)
  }

  let nextDigits = rawDigits.slice(0, MAX_DIGITS)
  const isUnchanged = nextDigits === prevDigits && nextDigits.length > 0

  if (isUnchanged && inputEvent.inputType === 'deleteContentBackward' && digitsBefore > 0) {
    nextDigits = nextDigits.slice(0, digitsBefore - 1) + nextDigits.slice(digitsBefore)
    digitsBefore--
  }

  if (
    isUnchanged &&
    inputEvent.inputType === 'deleteContentForward' &&
    digitsBefore < nextDigits.length
  ) {
    nextDigits = nextDigits.slice(0, digitsBefore) + nextDigits.slice(digitsBefore + 1)
  }

  if (/^0\d/.test(nextDigits)) {
    const trimmed = nextDigits.replace(/^0+/, '') || '0'
    digitsBefore = Math.max(0, digitsBefore - (nextDigits.length - trimmed.length))
    nextDigits = trimmed
  }

  amount.value = nextDigits ? Number(nextDigits) : null

  const nextFormatted = nextDigits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  input.value = nextFormatted
  setCursorByDigitIndex(input, digitsBefore)
}
</script>

<template>
  <div class="money-input">
    <BaseInput
      ref="input"
      v-bind="$attrs"
      type="text"
      inputmode="numeric"
      autocomplete="off"
      :class="{ 'with-currency': Boolean(currencySymbol) }"
      :model-value="formattedValue"
      :invalid
      @input="onInput"
    />

    <div v-if="currencySymbol && formattedValue" class="mirror" aria-hidden="true">
      <span class="ghost">{{ formattedValue }}</span>
      <span class="symbol">&nbsp;{{ currencySymbol }}</span>
    </div>
  </div>
</template>

<style scoped>
.money-input {
  position: relative;
  width: 100%;
}

.with-currency {
  padding-right: 34px;
}

.mirror {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  padding: 12px;
  border: 2px solid transparent;
  font: inherit;
  pointer-events: none;
  user-select: none;
  white-space: pre;
}

.ghost {
  visibility: hidden;
}

.symbol {
  color: var(--color-text-secondary);
}
</style>
