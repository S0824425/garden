<template>
  <main class="container">
    <h1 class="page-title">{{ categoryTitle }}</h1>
    <ProductFilters v-model="filters" />
    <ProductGrid :products="visibleProducts" />
  </main>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchCategory } from '../api'
import ProductFilters from '../components/ProductFilters.vue'
import ProductGrid from '../components/ProductGrid.vue'

const route = useRoute()
const categoryTitle = ref('')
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

const load = async (id) => {
  try {
    const response = await fetchCategory(id)
    if (response && response.status === 'ERR') {
      categoryTitle.value = ''
      products.value = []
      return
    }
    categoryTitle.value = response.category ? response.category.title : ''
    products.value = Array.isArray(response.data) ? response.data : []
  } catch (e) {
    categoryTitle.value = ''
    products.value = []
  }
}

watch(() => route.params.id, (id) => id && load(id))

onMounted(() => load(route.params.id))
</script>

<style scoped>
.page-title {
  margin: 88px 0 0;
  font-size: 56px;
  font-weight: 700;
  letter-spacing: -0.5px;
}
</style>



