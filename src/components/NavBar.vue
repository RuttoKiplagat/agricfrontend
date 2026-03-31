<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Simple local state instead of Pinia store
const isLoggedIn = ref(localStorage.getItem('authToken') !== null)
const isAdmin = ref(localStorage.getItem('isAdmin') === 'true')

function logout() {
  localStorage.removeItem('authToken')
  localStorage.removeItem('isAdmin')
  isLoggedIn.value = false
  isAdmin.value = false
  router.push('/')
}
</script>

<template>
  <v-app-bar color="green-darken-2">
    <v-app-bar-title>
 <v-btn to="/" variant="text" class="text-white font-weight-bold">
  🌾 FarmShop
</v-btn>
</v-app-bar-title>
    
    <v-btn to="/products" color="white">Products</v-btn>
    <v-btn to="/cart" color="white">Cart</v-btn>
    
    <template v-if="isLoggedIn">
      <v-btn to="/orders" color="white">Orders</v-btn>
      <v-btn v-if="isAdmin" to="/admin" color="white">Admin</v-btn>
      <v-btn @click="logout" color="white">Logout</v-btn>
    </template>
    
    <v-btn v-else to="/login" color="white">Login</v-btn>
  </v-app-bar>
</template>