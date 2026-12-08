<template>
  <article class="card">
    <router-link :to="`/products/${product.id}`" class="card__image-wrap">
      <img :src="imageSrc" :alt="product.title" class="card__image" />
      <span v-if="discount" class="card__badge">-{{ discount }}%</span>
    </router-link>
    <div class="card__body">
      <router-link :to="`/products/${product.id}`" class="card__title">{{ product.title }}</router-link>
      <div class="card__prices">
        <span class="card__price">${{ formatPrice(currentPrice) }}</span>
        <span v-if="product.discont_price" class="card__old">${{ formatPrice(product.price) }}</span>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: { type: Object, required: true }
})

const currentPrice = computed(() => props.product.discont_price ?? props.product.price)

const discount = computed(() => {
  const { price, discont_price: discounted } = props.product
  if (!discounted || !price || Number(price) <= Number(discounted)) return 0
  return Math.round((1 - Number(discounted) / Number(price)) * 100)
})

const imageSrc = computed(() => {
  const image = props.product.image
  if (!image) return ''
  return image.startsWith('http') ? image : image
})

const formatPrice = (value) => {
  const number = Number(value)
  return Number.isInteger(number) ? number : number.toFixed(2)
}
</script>

<style scoped>
.card {
  border: 1px solid #dddddd;
  border-radius: 8px;
  background: #ffffff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.card__image-wrap {
  position: relative;
  display: block;
  height: 260px;
}
.card__image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
.card__badge {
  position: absolute;
  top: 12px;
  right: 16px;
  background: var(--green);
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 4px;
  line-height: 1.4;
}
.card__body {
  border-top: 1px solid #dddddd;
  padding: 19px 34px 21px;
  flex: 1;
}
.card__title {
  display: block;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
}
.card__prices {
  display: flex;
  align-items: baseline;
  gap: 14px;
}
.card__price {
  font-size: 32px;
  font-weight: 500;
}
.card__old {
  font-size: 20px;
  font-weight: 400;
  color: #8b8b8b;
  text-decoration: line-through;
}
</style>


