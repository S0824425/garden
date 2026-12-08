<template>
  <main>
    <section class="hero">
      <div class="hero__content container">
        <h1 class="hero__title">Amazing Discounts<br />on Garden Products!</h1>
        <router-link to="/products" class="hero__button">Check out</router-link>
      </div>
    </section>

    <section class="categories container">
      <div class="section-head">
        <h2 class="section-title">Categories</h2>
        <span class="section-head__line"></span>
        <router-link to="/categories" class="section-head__more">All categories</router-link>
      </div>
      <div class="categories__grid">
        <router-link
          v-for="category in homeCategories"
          :key="category.id"
          :to="`/categories/${category.id}`"
          class="category"
        >
          <img :src="category.image" :alt="category.title" class="category__image" />
          <span class="category__title">{{ category.title }}</span>
        </router-link>
      </div>
    </section>

    <section class="promo container">
      <div class="promo__inner">
        <img src="/img/banner-art.png" alt="" class="promo__art" />
        <h2 class="promo__title">5% off on the first order</h2>
        <form class="promo__form" @submit.prevent="submitDiscount">
          <input v-model="form.name" class="promo__input" type="text" placeholder="Name" required />
          <input ref="phoneInput" v-model="form.phone" class="promo__input" type="tel" placeholder="Phone number" required pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}" />
          <input v-model="form.email" class="promo__input" type="email" placeholder="Email" required />
          <button class="promo__submit" type="submit">Get a discount</button>
          <p v-if="discountStatus" class="promo__status">{{ discountStatus }}</p>
        </form>
      </div>
    </section>

    <section class="sale container">
      <div class="section-head">
        <h2 class="section-title">Sale</h2>
        <span class="section-head__line"></span>
        <router-link to="/sale" class="section-head__more">All sales</router-link>
      </div>
      <div class="sale__grid">
        <ProductCard v-for="product in saleProducts" :key="product.id" :product="product" />
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import IMask from 'imask'
import { fetchCategories, fetchProducts, sendDiscountRequest } from '../api'
import ProductCard from '../components/ProductCard.vue'

const categories = ref([])
const products = ref([])
const form = reactive({ name: '', phone: '', email: '' })
const discountStatus = ref('')
const phoneInput = ref(null)
let phoneMask = null

onMounted(() => {
  if (phoneInput.value) {
    phoneMask = IMask(phoneInput.value, { mask: '+{7} (000) 000-00-00' })
    phoneMask.on('accept', () => {
      form.phone = phoneMask.value
    })
  }
})

onBeforeUnmount(() => {
  if (phoneMask) phoneMask.destroy()
})

const homeCategories = computed(() => categories.value.slice(0, 4))

const saleProducts = computed(() =>
  products.value.filter((product) => product.discont_price).slice(0, 4)
)

const submitDiscount = async () => {
  try {
    const result = await sendDiscountRequest({ ...form })
    discountStatus.value = result.status === 'OK' ? 'Request Submitted' : ''
    form.name = ''
    form.phone = ''
    form.email = ''
    if (phoneMask) phoneMask.value = ''
  } catch (e) {
    discountStatus.value = ''
  }
}

onMounted(async () => {
  try {
    const [categoryList, productList] = await Promise.all([fetchCategories(), fetchProducts()])
    categories.value = Array.isArray(categoryList) ? categoryList : []
    products.value = Array.isArray(productList) ? productList : []
  } catch (e) {
    categories.value = []
    products.value = []
  }
})
</script>

<style scoped>
.hero {
  height: 601px;
  background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.08) 62%, rgba(0, 0, 0, 0.12) 100%), url('/img/hero.jpg');
  background-size: cover;
  background-position: center;
  color: #ffffff;
}
.hero__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-top: 72px;
}
.hero__title {
  margin: 0;
  font-size: 96px;
  line-height: 1.125;
  font-weight: 700;
  letter-spacing: -1px;
}
.hero__button {
  margin-top: 41px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 216px;
  height: 58px;
  background: var(--green);
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
  border-radius: 4px;
}

.section-head {
  display: flex;
  align-items: center;
  gap: 32px;
}
.section-head__line {
  flex: 1;
  height: 1px;
  background: #dddddd;
  margin-top: 10px;
}
.section-head__more {
  border: 1px solid #dddddd;
  border-radius: 4px;
  height: 36px;
  padding: 0 13px;
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  color: var(--text);
  white-space: nowrap;
}

.categories {
  padding-top: 90px;
}
.categories__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  margin-top: 39px;
}
.category {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.category__image {
  width: 100%;
  height: 351px;
  object-fit: cover;
  border-radius: 10px;
  display: block;
}
.category__title {
  margin-top: 20px;
  font-size: 16px;
  font-weight: 400;
  text-align: center;
  line-height: 1.3;
}

.promo {
  padding-top: 112px;
}
.promo__inner {
  position: relative;
  height: 485px;
  border-radius: 10px;
  background: linear-gradient(90deg, #2c922c 0%, #0b710b 100%);
  overflow: hidden;
}
.promo__art {
  position: absolute;
  left: 32px;
  bottom: 0;
  width: 748px;
  height: 360px;
  display: block;
}
.promo__title {
  position: absolute;
  top: 38px;
  left: 0;
  right: 0;
  margin: 0;
  text-align: center;
  color: #ffffff;
  font-size: 56px;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.5px;
}
.promo__form {
  position: absolute;
  top: 157px;
  left: 812px;
  width: 516px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.promo__input {
  height: 50px;
  padding: 0 27px;
  background: transparent;
  border: 1px solid #ffffff;
  border-radius: 6px;
  color: #ffffff;
  font-size: 18px;
  outline: none;
}
.promo__input::placeholder {
  color: #ffffff;
}
.promo__submit {
  height: 50px;
  margin-top: 16px;
  border: none;
  border-radius: 6px;
  background: #ffffff;
  color: var(--text);
  font-size: 18px;
  font-weight: 500;
}
.promo__status {
  margin: 0;
  color: #ffffff;
  font-size: 14px;
}
.promo__input:invalid:not(:placeholder-shown) {
  border-color: #ffd6d6;
}
.sale {
  padding-top: 92px;
}
.sale__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  margin-top: 34px;
}
</style>

