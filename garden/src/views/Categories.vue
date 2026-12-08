<template>
  <main class="container">
    <h1 class="page-title">Categories</h1>
    <div class="cats__grid">
      <router-link
        v-for="category in categories"
        :key="category.id"
        :to="`/categories/${category.id}`"
        class="cat"
      >
        <img :src="category.image" :alt="category.title" class="cat__image" />
        <span class="cat__title">{{ category.title }}</span>
      </router-link>
    </div>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { fetchCategories } from '../api'

const categories = ref([])

onMounted(async () => {
  try {
    const list = await fetchCategories()
    categories.value = Array.isArray(list) ? list : []
  } catch (e) {
    categories.value = []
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
.cats__grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 32px;
  margin-top: 38px;
}
.cat {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.cat__image {
  width: 100%;
  height: 244px;
  object-fit: cover;
  border-radius: 10px;
  display: block;
}
.cat__title {
  margin-top: 16px;
  font-size: 16px;
  font-weight: 400;
  text-align: center;
  line-height: 1.3;
}
</style>

