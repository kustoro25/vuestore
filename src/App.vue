<template>
  <div id="app">
    <Navbar />
    <router-view />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
</script>

<style>
* {
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

#app {
  margin: 0;
  padding: 0;
}

button {
  background-color: #41b883;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  outline: 0;
  padding: 16px;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #369c6d;
}

button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}
</style>
