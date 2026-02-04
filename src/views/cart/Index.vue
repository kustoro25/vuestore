<template>
  <div>
    <div id="page-wrap">
      <h1>Shopping Cart</h1>

      <div v-if="loading" class="loading">Loading cart...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else-if="cartItems.length === 0" class="empty-cart">
        <p>Your cart is empty</p>
        <router-link :to="{ name: 'product' }">
          <button>Continue Shopping</button>
        </router-link>
      </div>
      <div v-else>
        <ItemCart
          v-for="item in cartItems"
          :key="item.id"
          :item="item"
          @remove-item="removeFromCart"
        />

        <div class="summary">
          <div class="summary-row">
            <span>Subtotal:</span>
            <span>Rp{{ subtotal.toLocaleString() }}</span>
          </div>
          <div class="summary-row">
            <span>Tax (10%):</span>
            <span>Rp{{ tax.toLocaleString() }}</span>
          </div>
          <div class="summary-row total">
            <span>Total:</span>
            <span>Rp{{ totalPrice.toLocaleString() }}</span>
          </div>
        </div>

        <button id="checkout-button" @click="checkout" :disabled="isCheckingOut">
          {{ isCheckingOut ? 'Processing...' : 'Proceed to Checkout' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import ItemCart from '../../components/ItemCart.vue'

const cartItems = ref([])
const loading = ref(true)
const error = ref(null)
const isCheckingOut = ref(false)

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const subtotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + (Number(item.price) || 0), 0)
})

const tax = computed(() => {
  return subtotal.value * 0.1 // 10% tax
})

const totalPrice = computed(() => {
  return subtotal.value + tax.value
})

const fetchCartItems = async () => {
  try {
    loading.value = true
    error.value = null
    // In a real app, you would get user ID from auth store
    const userId = 2
    const response = await axios.get(`${API_BASE_URL}/orders/user/${userId}`)

    // Assuming API returns array of cart items
    cartItems.value = response.data.map((item) => ({
      ...item,
      price: Number(item.price) || 0,
    }))
  } catch (err) {
    console.error('Error fetching cart items:', err)
    error.value = 'Failed to load cart items. Please try again later.'
    cartItems.value = []
  } finally {
    loading.value = false
  }
}

const removeFromCart = async (productId) => {
  try {
    // In a real app, you would get user ID from auth store
    const userId = 2
    await axios.delete(`${API_BASE_URL}/orders/delete/user/${userId}/product/${productId}`)

    // Remove item from local state
    const index = cartItems.value.findIndex((item) => item.id === productId)
    if (index !== -1) {
      cartItems.value.splice(index, 1)
    }
  } catch (err) {
    console.error('Error removing item from cart:', err)
    alert('Failed to remove item from cart. Please try again.')
  }
}

const checkout = async () => {
  try {
    isCheckingOut.value = true
    // In a real app, you would implement actual checkout logic
    alert(`Checkout successful! Total: Rp${totalPrice.value.toLocaleString()}`)

    // Clear cart after successful checkout
    cartItems.value = []
  } catch (err) {
    console.error('Error during checkout:', err)
    alert('Checkout failed. Please try again.')
  } finally {
    isCheckingOut.value = false
  }
}

onMounted(() => {
  fetchCartItems()
})
</script>

<style scoped>
#page-wrap {
  margin: auto;
  max-width: 800px;
  min-height: calc(100vh - 75px);
  padding: 20px;
}

h1 {
  border-bottom: 2px solid #41b883;
  margin: 0 0 24px;
  padding: 16px 0;
  color: #333;
}

.summary {
  border-top: 2px solid #eee;
  margin: 24px 0;
  padding: 24px 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 1.1rem;
}

.summary-row.total {
  font-size: 1.3rem;
  font-weight: bold;
  color: #41b883;
  border-top: 1px solid #eee;
  padding-top: 12px;
  margin-top: 12px;
}

#checkout-button {
  width: 100%;
  font-size: 1.1rem;
  padding: 20px;
  margin-top: 20px;
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
}

.empty-cart p {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 24px;
}

.empty-cart button {
  background-color: #41b883;
  padding: 12px 32px;
}

.loading,
.error {
  text-align: center;
  padding: 60px 20px;
  font-size: 1.2rem;
}

.loading {
  color: #41b883;
}

.error {
  color: #ff6b6b;
}
</style>
