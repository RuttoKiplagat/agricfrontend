import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../components/HomePage.vue'
import Products from '../components/Products.vue'
import Cart from '../components/Cart.vue'
import Login from '../components/Login.vue'
import Register from '../components/Register.vue'
import Orders from '../components/Orders.vue'
import Admin from '../components/Admin.vue'
const router = createRouter({
  history: createWebHistory(),
  routes: [{
    path: '/',
    name: 'homepage',
    component: HomePage
  }, {
    path: '/products',
    name: 'products',
    component: Products
  }, {
    path: '/cart',
    name: 'cart',
    component: Cart
  }, {
    path: '/login',
    name: 'login',
    component: Login
  }, {
    path: '/register',
    name: 'register',
    component: Register
  }, {
    path: '/orders',
    name: 'orders',
    component: Orders
  }, {
    path: '/admin',
    name: 'admin',
    component: Admin
  }]
})


export default router