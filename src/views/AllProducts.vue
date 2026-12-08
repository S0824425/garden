<template>
  <main class="container">
    <h1 class="page-title">All products</h1>
    <ProductFilters v-model="filters" />
    <ProductGrid :products="visibleProducts" />
  </main>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { fetchProducts } from '../api'
import ProductFilters from '../components/ProductFilters.vue'
import ProductGrid from '../components/ProductGrid.vue'

const products = ref([])
let filters = ref({ priceFrom: '', priceTo: '', discounted: false, sort: 'default' })

const visibleProducts = computed(() => {
  let list = [...products.value]

  if (filters.value.discounted) {
    list = list.filter((product) => product.discont_price)
  }

  const price = (product) => Number(product.discont_price ?? product.price)
  const from = Number(filters.value.priceFrom)
  const to = Number(filters.value.priceTo)
  if (filters.value.priceFrom !== '' && !Number.isNaN(from)) {
    list = list.filter((product) => price(product) >= from)
  }
  if (filters.value.priceTo !== '' && !Number.isNaN(to)) {
    list = list.filter((product) => price(product) <= to)
  }

  if (filters.value.sort === 'price-asc') list.sort((a, b) => price(a) - price(b))
  if (filters.value.sort === 'price-desc') list.sort((a, b) => price(b) - price(a))

  return list
})

onMounted(async () => {
  try {
    const list = await fetchProducts()
    products.value = Array.isArray(list) ? list : []
  } catch (e) {
    products.value = []
  }
})
</script>

<style scoped>
.page-title {
  margin: 88px 0 0;
  font-size: 56px;
  font-weight: 700;
  letter-spacing: -0.5px;
}
</style>



