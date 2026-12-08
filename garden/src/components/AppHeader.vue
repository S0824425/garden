<template>
  <header class="header">
    <div class="container header__inner">
      <router-link to="/" class="header__logo">
        <img src="/img/logo.png" alt="" />
      </router-link>
      <nav class="header__nav">
        <router-link to="/" class="header__link">Main Page</router-link>
        <router-link to="/categories" class="header__link">Categories</router-link>
        <router-link to="/products" class="header__link">All products</router-link>
        <router-link to="/sale" class="header__link">All sales</router-link>
      </nav>
      <router-link to="/cart" class="header__cart">
        <img src="/img/bag.svg" alt="cart" />
        <span v-if="count" class="header__badge">{{ count }}</span>
      </router-link>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { cart, cartCount } from '../cart'

const count = computed(() => cartCount())
</script>

<style scoped>
.header {
  height: 127px;
  background: #ffffff;
  position: relative;
  z-index: 5;
}
.header__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.header__logo img {
  width: 70px;
  height: 71px;
  display: block;
}
.header__nav {
  display: flex;
  gap: 40px;
  margin-right: 30px;
}
.header__link {
  font-size: 16px;
  font-weight: 500;
  line-height: 1;
}
.header__cart {
  position: relative;
  width: 48px;
  height: 48px;
}
.header__cart img {
  width: 48px;
  height: 48px;
  display: block;
}
.header__badge {
  position: absolute;
  top: -6px;
  right: -4px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 10px;
  background: var(--green);
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>

