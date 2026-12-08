import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import Categories from './views/Categories.vue'
import AllProducts from './views/AllProducts.vue'
import Sale from './views/Sale.vue'
import CategoryProducts from './views/CategoryProducts.vue'
import Product from './views/Product.vue'
import Cart from './views/Cart.vue'
import NotFound from './views/NotFound.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/categories', name: 'categories', component: Categories },
    { path: '/products', name: 'products', component: AllProducts },
    { path: '/sale', name: 'sale', component: Sale },
    { path: '/categories/:id', name: 'category', component: CategoryProducts },
    { path: '/products/:id', name: 'product', component: Product },
    { path: '/cart', name: 'cart', component: Cart },
    { path: '/:pathMatch(.*)*', name: 'notfound', component: NotFound }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
