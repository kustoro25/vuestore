<template>
  <div class="not-found">
    <h1>404</h1>
    <h2>Page Not Found</h2>
    <p>The page you are looking for doesn't exist or has been moved.</p>
    <router-link :to="{ name: 'product' }">
      <button>Go Back Home</button>
    </router-link>
  </div>
</template>

<script setup>
// No script needed for this component
</script>

<style scoped>
.not-found {
  text-align: center;
  padding: 100px 20px;
  min-height: calc(100vh - 75px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.not-found h1 {
  font-size: 6rem;
  color: #41b883;
  margin: 0;
  line-height: 1;
}

.not-found h2 {
  font-size: 2rem;
  color: #333;
  margin: 20px 0 10px;
}

.not-found p {
  color: #666;
  font-size: 1.1rem;
  max-width: 400px;
  margin-bottom: 30px;
}

.not-found button {
  padding: 12px 32px;
}
</style>
