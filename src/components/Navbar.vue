<template>
  <div id="nav-bar">
    <router-link :to="{ name: 'product' }" id="products-link">
      <h1>Vuestore</h1>
    </router-link>
    <router-link :to="{ name: 'cart' }" id="cart-link">
      <button>Cart</button>
    </router-link>
  </div>
</template>

<script setup>
// No script needed for this component
</script>

<style scoped>
#nav-bar {
  border-bottom: 1px solid #ddd;
  height: 75px;
  width: 100%;
  position: relative;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

#products-link {
  text-align: center;
  display: block;
  color: #41b883;
  font-size: 22px;
  left: 32px;
  position: absolute;
  top: 16px;
  text-decoration: none;
}

#products-link h1 {
  margin: 0;
}

#cart-link {
  position: absolute;
  right: 16px;
  top: 16px;
}

#cart-link button {
  padding: 12px 24px;
}
</style>
