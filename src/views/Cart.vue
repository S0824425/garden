<template>
  <main class="container">
    <div class="cart-head">
      <h1 class="page-title">Shopping cart</h1>
      <span class="cart-head__line"></span>
      <router-link to="/products" class="cart-head__back">Back to the store</router-link>
    </div>

    <div v-if="items.length" class="cart">
      <div class="cart__list">
        <div v-for="item in items" :key="item.id" class="cart-item">
          <div class="cart-item__image">
            <img :src="item.image" :alt="item.title" />
          </div>
          <div class="cart-item__body">
            <div class="cart-item__top">
              <router-link :to="`/products/${item.id}`" class="cart-item__title">{{ item.title }}</router-link>
              <button class="cart-item__remove" type="button" @click="removeFromCart(item.id)">✕</button>
            </div>
            <div class="cart-item__bottom">
              <div class="qty">
                <button class="qty__btn" type="button" @click="changeQuantity(item.id, -1)">−</button>
                <span class="qty__value">{{ item.quantity }}</span>
                <button class="qty__btn" type="button" @click="changeQuantity(item.id, 1)">+</button>
              </div>
              <div class="cart-item__prices">
                <span class="cart-item__price">${{ formatPrice(item.price * item.quantity) }}</span>
                <span v-if="item.discont_price" class="cart-item__old">${{ formatPrice(item.discont_price * item.quantity) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <aside class="order">
        <h2 class="order__title">Order details</h2>
        <div class="order__count">{{ totalCount }} items</div>
        <div class="order__total-row">
          <span class="order__total-label">Total</span>
          <span class="order__total">${{ formattedTotal }}</span>
        </div>
        <form class="order__form" @submit.prevent="submit">
          <input v-model="form.name" class="order__input" type="text" placeholder="Name" required />
          <input ref="phoneInput" v-model="form.phone" class="order__input" type="tel" placeholder="Phone number" required pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}" />
          <input v-model="form.email" class="order__input" type="email" placeholder="Email" required />
          <button class="order__submit" type="submit">{{ placed ? 'The Order is Placed' : 'Order' }}</button>
        </form>
      </aside>
    </div>

    <div v-else class="empty">
      <p class="empty__text">Looks like you have no items in your basket currently.</p>
      <router-link to="/products" class="empty__button">Continue Shopping</router-link>
    </div>

    <div v-if="placed" class="success">
      <div class="success__box">
        <button class="success__close" type="button" @click="placed = false">✕</button>
        <h2 class="success__title">Congratulations!</h2>
        <p class="success__text">Your order has been successfully placed on the website.</p>
        <p class="success__text">A manager will contact you shortly to confirm your order.</p>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { cart, cartTotal, changeQuantity, clearCart, removeFromCart } from '../cart'
import { sendOrder } from '../api'
import IMask from 'imask'

const placed = ref(false)
const form = reactive({ name: '', phone: '', email: '' })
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

const items = computed(() => cart.items)
const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
const formattedTotal = computed(() => cartTotal().toFixed(2).replace('.', ','))

const formatPrice = (value) => {
  const number = Number(value)
  return Number.isInteger(number) ? number : number.toFixed(2)
}

const submit = async () => {
  if (!items.value.length) return
  try {
    await sendOrder({ name: form.name, phone: form.phone, email: form.email, items: items.value })
    clearCart()
    placed.value = true
    form.name = ''
    form.phone = ''
    form.email = ''
    if (phoneMask) phoneMask.value = ''
  } catch (e) {
    placed.value = false
  }
}
</script>

<style scoped>
.page-title {
  margin: 0;
  font-size: 56px;
  font-weight: 700;
  letter-spacing: -0.5px;
}
.cart-head {
  display: flex;
  align-items: center;
  gap: 32px;
  padding-top: 48px;
}
.cart-head__line {
  flex: 1;
  height: 1px;
  background: #dddddd;
  margin-top: 10px;
}
.cart-head__back {
  border: 1px solid #dddddd;
  border-radius: 4px;
  padding: 10px 16px;
  font-size: 14px;
  white-space: nowrap;
}
.cart {
  display: grid;
  grid-template-columns: 780px 1fr;
  gap: 32px;
  margin-top: 40px;
}
.cart__list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.cart-item {
  display: flex;
  border: 1px solid #dddddd;
  border-radius: 8px;
  overflow: hidden;
  height: 180px;
}
.cart-item__image {
  width: 180px;
  flex: 0 0 180px;
  padding: 12px;
}
.cart-item__image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
.cart-item__body {
  flex: 1;
  border-left: 1px solid #dddddd;
  padding: 26px 30px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.cart-item__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}
.cart-item__title {
  font-size: 18px;
  font-weight: 400;
}
.cart-item__remove {
  border: none;
  background: transparent;
  font-size: 18px;
  line-height: 1;
  color: var(--text);
}
.cart-item__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.qty {
  display: flex;
  align-items: center;
  border: 1px solid #dddddd;
  border-radius: 4px;
  height: 46px;
  width: 180px;
  justify-content: space-between;
}
.qty__btn {
  width: 48px;
  height: 100%;
  border: none;
  background: transparent;
  font-size: 20px;
}
.qty__value {
  font-size: 18px;
  font-weight: 500;
}
.cart-item__prices {
  display: flex;
  align-items: baseline;
  gap: 12px;
}
.cart-item__price {
  font-size: 32px;
  font-weight: 600;
}
.cart-item__old {
  font-size: 20px;
  color: #8b8b8b;
  text-decoration: line-through;
}
.order {
  background: #f1f3f4;
  border-radius: 8px;
  padding: 32px;
  height: fit-content;
}
.order__title {
  margin: 0;
  font-size: 36px;
  font-weight: 700;
}
.order__count {
  margin-top: 12px;
  font-size: 28px;
  color: #6b6b6b;
}
.order__total-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-top: 2px;
}
.order__total-label {
  font-size: 28px;
  color: #6b6b6b;
}
.order__total {
  font-size: 56px;
  font-weight: 700;
}
.order__form {
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.order__input {
  height: 52px;
  border: none;
  border-radius: 6px;
  padding: 0 20px;
  font-size: 16px;
  background: #ffffff;
  outline: none;
}
.order__submit {
  height: 52px;
  border: none;
  border-radius: 6px;
  background: var(--green);
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
}
.empty {
  padding: 44px 0 130px;
}
.empty__text {
  margin: 0;
  font-size: 18px;
}
.empty__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 30px;
  height: 58px;
  padding: 0 32px;
  border-radius: 4px;
  background: var(--green);
  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
}
.success {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 160px;
  z-index: 20;
}
.success__box {
  position: relative;
  background: var(--green);
  color: #ffffff;
  border-radius: 10px;
  padding: 40px 44px;
  width: 528px;
}
.success__close {
  position: absolute;
  top: 22px;
  right: 24px;
  border: none;
  background: transparent;
  color: #ffffff;
  font-size: 26px;
  line-height: 1;
}
.success__title {
  margin: 0 0 16px;
  font-size: 36px;
  font-weight: 700;
}
.success__text {
  margin: 0 0 14px;
  font-size: 18px;
  line-height: 1.4;
}
</style>











