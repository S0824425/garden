import { reactive } from 'vue'

const STORAGE_KEY = 'garden-cart'

const saved = (() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
})()

export const cart = reactive({
  items: Array.isArray(saved) ? saved : []
})

const persist = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart.items))
  } catch (e) {
    /* storage unavailable */
  }
}

export const addToCart = (product) => {
  const existing = cart.items.find((item) => item.id === product.id)
  if (existing) {
    existing.quantity += 1
  } else {
    cart.items.push({
      id: product.id,
      title: product.title,
      price: product.discont_price ?? product.price,
      discont_price: product.discont_price,
      image: product.image,
      quantity: 1
    })
  }
  persist()
}

export const removeFromCart = (id) => {
  cart.items = cart.items.filter((item) => item.id !== id)
  persist()
}

export const changeQuantity = (id, delta) => {
  const item = cart.items.find((entry) => entry.id === id)
  if (!item) return
  item.quantity = Math.max(1, item.quantity + delta)
  persist()
}

export const clearCart = () => {
  cart.items = []
  persist()
}

export const cartCount = () => cart.items.reduce((sum, item) => sum + item.quantity, 0)

export const cartTotal = () => cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
