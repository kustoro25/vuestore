<template>
  <div>
    <div id="page-wrap">
      <div v-if="loading" class="loading">Loading products...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else class="grid-wrap">
        <ProductItem v-for="product in products" :key="product.id" :product="product" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import ProductItem from '../../components/ProductItem.vue'

const products = ref([])
const loading = ref(true)
const error = ref(null)

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const fetchProducts = async () => {
  try {
    loading.value = true
    error.value = null
    const response = await axios.get(`${API_BASE_URL}/products`)
    products.value = response.data.map((product) => ({
      ...product,
      price: Number(product.price) || 0,
      averageRating: Number(product.averageRating) || 0,
    }))
  } catch (err) {
    console.error('Error fetching products:', err)
    error.value = 'Failed to load products. Please try again later.'
    // Fallback to mock data if API fails
    products.value = []
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchProducts()
})
</script>

<style scoped>
#page-wrap {
  margin: auto;
  max-width: 1200px;
  min-height: calc(100vh - 75px);
  padding: 20px;
}

.grid-wrap {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-top: 16px;
  gap: 20px;
}

.grid-wrap::after {
  content: '';
  flex: auto;
}

.loading,
.error {
  text-align: center;
  padding: 40px;
  font-size: 1.2rem;
}

.loading {
  color: #41b883;
}

.error {
  color: #ff6b6b;
}

/* Responsive design */
@media (max-width: 1024px) {
  .product-item {
    width: 48%;
  }
}

@media (max-width: 768px) {
  .product-item {
    width: 100%;
  }
}
</style>
