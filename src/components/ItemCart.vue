<template>
  <div class="product-container">
    <img :src="imageUrl" :alt="item.name" class="product-image" />
    <div class="details-wrap">
      <h3>{{ item.name }}</h3>
      <p class="price">Rp{{ item.price.toLocaleString() }}</p>
    </div>
    <button class="remove-button" @click="removeItem">Remove</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['remove-item'])

const imageUrl = computed(() => {
  if (props.item.imageUrl?.startsWith('http')) {
    return props.item.imageUrl
  }
  return `https://vuestore-backend.vercel.app${props.item.imageUrl || '/placeholder-image.jpg'}`
})

const removeItem = () => {
  emit('remove-item', props.item.id)
}
</script>

<style scoped>
.product-container {
  align-items: center;
  border-bottom: 1px solid #ddd;
  display: flex;
  padding: 16px;
  width: 100%;
  gap: 16px;
}

.product-image {
  flex: 1;
  height: 100px;
  width: 100px;
  object-fit: cover;
  border-radius: 8px;
}

.details-wrap {
  padding: 0 16px;
  flex: 3;
}

.details-wrap h3 {
  margin: 0 0 8px 0;
  color: #333;
}

.details-wrap .price {
  color: #41b883;
  font-weight: bold;
  font-size: 1.1rem;
  margin: 0;
}

.remove-button {
  flex: 1;
  margin: auto;
  max-width: 120px;
  background-color: #ff6b6b;
}

.remove-button:hover {
  background-color: #ff5252;
}
</style>
