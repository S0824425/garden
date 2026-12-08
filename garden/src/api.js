const request = async (url, options) => {
  const response = await fetch(url, options)
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }
  return response.json()
}

export const fetchCategories = () => request('/categories/all')

export const fetchCategory = (id) => request(`/categories/${id}`)

export const fetchProducts = () => request('/products/all')

export const fetchProduct = (id) => request(`/products/${id}`)

export const sendOrder = (order) =>
  request('/order/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  })

export const sendDiscountRequest = (payload) =>
  request('/sale/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
