<template>
  <div class="product-item">
    <img :src="imageUrl" :alt="product.name" class="product-image" />
    <h3 class="product-name">{{ product.name }}</h3>
    <p class="product-price">Rp{{ product.price.toLocaleString() }}</p>
    <router-link :to="{ name: 'product-detail', params: { id: product.code } }">
      <button>Detail</button>
    </router-link>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const imageUrl = computed(() => {
  // Check if imageUrl is a full URL or a local path
  if (props.product.imageUrl?.startsWith('http')) {
    return props.product.imageUrl
  }
  return `https://vuestore-backend.vercel.app${props.product.imageUrl || '/placeholder-image.jpg'}`
})
</script>

<style scoped>
.product-item {
  align-items: center;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  margin-bottom: 2%;
  padding: 20px;
  position: relative;
  width: 32%;
  transition:
    transform 0.3s,
    box-shadow 0.3s;
  background-color: white;
}

.product-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.product-image {
  height: 200px;
  width: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 16px;
}

.product-name {
  margin: 8px 0;
  font-size: 1.1rem;
  text-align: center;
  color: #333;
}

.product-price {
  color: #41b883;
  font-weight: bold;
  font-size: 1.2rem;
  margin: 8px 0 16px;
}

a {
  width: 100%;
  text-decoration: none;
}

button {
  width: 100%;
}
</style>
