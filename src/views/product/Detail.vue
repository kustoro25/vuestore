<template>
  <div>
    <div v-if="loading" class="loading">Loading product details...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <NotFound v-else-if="!product" />
    <div v-else id="page-wrap">
      <div v-if="notification.show" class="notification" :class="notification.type">
        {{ notification.message }}
      </div>

      <div id="img-wrap">
        <img :src="imageUrl" :alt="product.name" />
      </div>
      <div id="product-details">
        <h1>{{ product.name }}</h1>
        <h3 id="price">Rp{{ product.price.toLocaleString() }}</h3>
        <div class="rating">
          <span class="stars">★★★★★</span>
          <span class="rating-text">Average rating: {{ product.averageRating.toFixed(1) }}</span>
        </div>
        <button id="add-to-cart" @click="addToCart" :disabled="isAddingToCart">
          {{ isAddingToCart ? 'Adding...' : 'Add to Cart' }}
        </button>
        <div class="description">
          <h3>Description</h3>
          <p>{{ product.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import NotFound from '../errors/404.vue'

const route = useRoute()
const product = ref(null)
const loading = ref(true)
const error = ref(null)
const isAddingToCart = ref(false)
const notification = ref({
  show: false,
  message: '',
  type: 'success',
})

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const imageUrl = computed(() => {
  if (!product.value?.imageUrl) return '/placeholder-image.jpg'
  if (product.value.imageUrl.startsWith('http')) {
    return product.value.imageUrl
  }
  return `${API_BASE_URL.replace('/api', '')}${product.value.imageUrl}`
})

const showNotification = (message, type = 'success') => {
  notification.value = { show: true, message, type }
  setTimeout(() => {
    notification.value.show = false
  }, 3000)
}

const addToCart = async () => {
  try {
    isAddingToCart.value = true
    // In a real app, you would get user ID from auth store
    const userId = 2
    await axios.post(`${API_BASE_URL}/orders/update/user/${userId}`, {
      product_id: product.value.id,
    })
    showNotification('Item added to cart successfully!')
  } catch (err) {
    console.error('Error adding to cart:', err)
    showNotification('Failed to add item to cart. Please try again.', 'error')
  } finally {
    isAddingToCart.value = false
  }
}

const fetchProduct = async () => {
  try {
    loading.value = true
    error.value = null
    const productId = route.params.id
    const response = await axios.get(`${API_BASE_URL}/products/${productId}`)
    product.value = {
      ...response.data,
      price: Number(response.data.price) || 0,
      averageRating: Number(response.data.averageRating) || 0,
    }
  } catch (err) {
    console.error('Error fetching product:', err)
    error.value = 'Product not found or failed to load.'
    product.value = null
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchProduct()
})
</script>

<style scoped>
#page-wrap {
  margin: 20px auto;
  padding: 20px;
  max-width: 1000px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}

#img-wrap {
  text-align: center;
}

#img-wrap img {
  width: 100%;
  max-width: 500px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

#product-details {
  padding: 20px;
  position: relative;
}

#product-details h1 {
  margin: 0 0 16px 0;
  color: #333;
  font-size: 2rem;
}

#price {
  color: #41b883;
  font-size: 1.8rem;
  margin: 0 0 20px 0;
}

.rating {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 20px 0;
}

.stars {
  color: #ffc107;
  font-size: 1.2rem;
}

.rating-text {
  color: #666;
  font-size: 0.9rem;
}

#add-to-cart {
  width: 100%;
  margin: 20px 0 30px;
  font-size: 1.1rem;
}

.description {
  border-top: 1px solid #eee;
  padding-top: 20px;
}

.description h3 {
  margin: 0 0 12px 0;
  color: #333;
}

.description p {
  color: #666;
  line-height: 1.6;
}

.notification {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 15px 25px;
  border-radius: 8px;
  color: white;
  z-index: 1000;
  animation: slideIn 0.3s ease-out;
}

.notification.success {
  background-color: #41b883;
}

.notification.error {
  background-color: #ff6b6b;
}

.loading,
.error {
  text-align: center;
  padding: 100px 20px;
  font-size: 1.2rem;
}

.loading {
  color: #41b883;
}

.error {
  color: #ff6b6b;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Responsive design */
@media (max-width: 768px) {
  #page-wrap {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  #img-wrap img {
    max-width: 100%;
  }
}
</style>
