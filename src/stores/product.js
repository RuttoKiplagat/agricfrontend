import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useProductsStore = defineStore('products', () => {
  // State
  const products = ref([])
  const categories = ref([])
  const currentProduct = ref(null)
  const loading = ref(false)
  const error = ref(null)
  
  // Getters
  const featuredProducts = computed(() => products.value.slice(0, 4))
  
  const productsByCategory = computed(() => {
    return (categoryId) => {
      if (!categoryId) return products.value
      return products.value.filter(p => p.category_id === categoryId)
    }
  })
  
  const inStockProducts = computed(() => {
    return products.value.filter(p => p.stock > 0)
  })
  
  // Actions
  async function fetchProducts(categoryId = null) {
    loading.value = true
    error.value = null
    
    try {
      const url = categoryId ? `/products?category_id=${categoryId}` : '/products'
      const response = await api.get(url)
      products.value = response.data
      return products.value
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch products'
      throw err
    } finally {
      loading.value = false
    }
  }
  
  async function fetchCategories() {
    loading.value = true
    
    try {
      const response = await api.get('/categories')
      categories.value = response.data
      return categories.value
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch categories'
      throw err
    } finally {
      loading.value = false
    }
  }
  
  async function fetchProduct(id) {
    loading.value = true
    error.value = null
    
    try {
      const response = await api.get(`/products/${id}`)
      currentProduct.value = response.data
      return currentProduct.value
    } catch (err) {
      error.value = err.response?.data?.message || 'Product not found'
      throw err
    } finally {
      loading.value = false
    }
  }
  
  function reset() {
    products.value = []
    categories.value = []
    currentProduct.value = null
    error.value = null
  }
  
  return {
    // State
    products,
    categories,
    currentProduct,
    loading,
    error,
    // Getters
    featuredProducts,
    productsByCategory,
    inStockProducts,
    // Actions
    fetchProducts,
    fetchCategories,
    fetchProduct,
    reset
  }
})