<template>
  <div class="filters">
    <div class="filters__group filters__group--price">
      <span class="filters__label">Price</span>
      <input v-model="priceFrom" class="filters__input" type="text" placeholder="from" />
      <input v-model="priceTo" class="filters__input" type="text" placeholder="to" />
    </div>
    <div v-if="showDiscounted" class="filters__check">
      <span class="filters__label">Discounted items</span>
      <span class="checkbox" :class="{ 'checkbox--checked': discounted }" @click="toggleDiscounted">
        <svg v-if="discounted" width="12" height="10" viewBox="0 0 12 10" fill="none">
          <path d="M1 5L4.5 8.5L11 1" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
    </div>
    <div class="filters__group filters__group--sort">
      <span class="filters__label">Sorted</span>
      <select v-model="sort" class="filters__select">
        <option value="default">by default</option>
        <option value="price-asc">price: low-high</option>
        <option value="price-desc">price: high-low</option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: Object, required: true },
  showDiscounted: { type: Boolean, default: true }
})
const emit = defineEmits(['update:modelValue'])

const priceFrom = computed({
  get: () => props.modelValue.priceFrom,
  set: (value) => emit('update:modelValue', { ...props.modelValue, priceFrom: value })
})
const priceTo = computed({
  get: () => props.modelValue.priceTo,
  set: (value) => emit('update:modelValue', { ...props.modelValue, priceTo: value })
})
const sort = computed({
  get: () => props.modelValue.sort,
  set: (value) => emit('update:modelValue', { ...props.modelValue, sort: value })
})
const discounted = computed(() => props.modelValue.discounted)

const toggleDiscounted = () => {
  emit('update:modelValue', { ...props.modelValue, discounted: !props.modelValue.discounted })
}
</script>

<style scoped>
.filters {
  display: flex;
  align-items: center;
  gap: 34px;
  margin-top: 42px;
}
.filters__group {
  display: flex;
  align-items: center;
  gap: 14px;
}
.filters__label {
  font-size: 16px;
  font-weight: 600;
}
.filters__input {
  width: 96px;
  height: 40px;
  border: 1px solid #dddddd;
  border-radius: 4px;
  padding: 0 14px;
  font-size: 16px;
  color: var(--text);
  outline: none;
}
.filters__input::placeholder {
  color: #9aa0a6;
}
.filters__check {
  display: flex;
  align-items: center;
  gap: 26px;
}
.checkbox {
  width: 22px;
  height: 22px;
  border-radius: 4px;
  border: 1px solid #dddddd;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.checkbox--checked {
  background: var(--green);
  border-color: var(--green);
}
.filters__group--sort {
  gap: 18px;
}
.filters__select {
  height: 40px;
  width: 222px;
  border: 1px solid #dddddd;
  border-radius: 4px;
  padding: 0 16px;
  font-size: 16px;
  color: var(--text);
  background: #ffffff;
  outline: none;
}
</style>


