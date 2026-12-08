<template>
  <main class="container">
    <div v-if="product" class="product">
      <div class="product__media">
        <img :src="imageSrc" :alt="product.title" />
      </div>
      <div class="product__info">
        <h1 class="product__title">{{ product.title }}</h1>
        <div class="product__prices">
          <span class="product__price">${{ formatPrice(currentPrice) }}</span>
          <span v-if="product.discont_price" class="product__old">${{ formatPrice(product.price) }}</span>
          <span v-if="discount" class="product__badge">-{{ discount }}%</span>
        </div>
        <div class="product__actions">
          <div class="qty">
            <button class="qty__btn" type="button" @click="changeQty(-1)">−</button>
            <span class="qty__value">{{ quantity }}</span>
            <button class="qty__btn" type="button" @click="changeQty(1)">+</button>
          </div>
          <button class="product__add" type="button" @click="add">
            {{ added ? 'Added' : 'Add to cart' }}
          </button>
        </div>
        <h2 class="product__subtitle">Description</h2>
        <p class="product__description">{{ product.description }}</p>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fetchProduct } from '../api'
import { addToCart } from '../cart'

const route = useRoute()
const product = ref(null)
const quantity = ref(1)
const added = ref(false)

const currentPrice = computed(() => (product.value ? product.value.discont_price ?? product.value.price : 0))

const discount = computed(() => {
  if (!product.value || !product.value.discont_price) return 0
  const { price, discont_price: discounted } = product.value
  return Math.round((1 - Number(discounted) / Number(price)) * 100)
})

const imageSrc = computed(() => (product.value ? product.value.image : ''))

const formatPrice = (value) => {
  const number = Number(value)
  return Number.isInteger(number) ? number : number.toFixed(2)
}

const changeQty = (delta) => {
  quantity.value = Math.max(1, quantity.value + delta)
}

const add = () => {
  if (!product.value || added.value) return
  addToCart(product.value)
  added.value = true
}

const load = async (id) => {
  try {
    const response = await fetchProduct(id)
    product.value = Array.isArray(response) ? response[0] : response
  } catch (e) {
    product.value = null
  }
}

watch(() => route.params.id, (id) => {
  added.value = false
  quantity.value = 1
  if (id) load(id)
})

onMounted(() => load(route.params.id))
</script>

<style scoped>
.product {
  display: grid;
  grid-template-columns: 746px 1fr;
  gap: 44px;
  padding-top: 61px;
}
.product__media {
  max-height: 700px;
  overflow: hidden;
}
.product__media img {
  width: 100%;
  max-height: 700px;
  object-fit: contain;
  display: block;
}
.product__info {
  padding-top: 15px;
}
.product__title {
  margin: 0;
  font-size: 48px;
  font-weight: 700;
  letter-spacing: -0.5px;
}
.product__prices {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 24px;
}
.product__price {
  font-size: 56px;
  font-weight: 700;
}
.product__old {
  font-size: 32px;
  color: #8b8b8b;
  text-decoration: line-through;
}
.product__badge {
  background: var(--green);
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 4px;
}
.product__actions {
  display: flex;
  gap: 32px;
  margin-top: 40px;
}
.qty {
  display: flex;
  align-items: center;
  border: 1px solid #dddddd;
  border-radius: 4px;
  height: 52px;
  width: 190px;
  justify-content: space-between;
}
.qty__btn {
  width: 52px;
  height: 100%;
  border: none;
  background: transparent;
  font-size: 22px;
  color: var(--text);
}
.qty__value {
  font-size: 18px;
  font-weight: 500;
}
.product__add {
  flex: 1;
  max-width: 300px;
  height: 52px;
  border: none;
  border-radius: 4px;
  background: var(--green);
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
}
.product__subtitle {
  margin: 42px 0 0;
  font-size: 20px;
  font-weight: 600;
}
.product__description {
  margin: 18px 0 0;
  font-size: 16px;
  line-height: 1.45;
  color: #5f6368;
  display: -webkit-box;
  -webkit-line-clamp: 12;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>



