<script setup>
import { onMounted, ref } from 'vue'
import { useProductsStore } from '@/stores/product.js'
import ProductCard from './ProductCard.vue'  // Relative path since same folder

const productsStore = useProductsStore()
const selectedCategory = ref(null)

onMounted(() => {
  productsStore.fetchProducts()
  productsStore.fetchCategories()
})

function filterByCategory(categoryId) {
  selectedCategory.value = categoryId
  productsStore.fetchProducts(categoryId)
}

function clearFilter() {
  selectedCategory.value = null
  productsStore.fetchProducts()
}
</script>

<template>
  <v-container class="py-8">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center flex-wrap mb-6">
      <div>
        <h1 class="text-h3 font-weight-bold mb-2">Farm Inputs & Supplies</h1>
        <p class="text-body-1 text-grey">Quality products for better yields</p>
      </div>
      <v-chip color="green-lighten-4" text-color="green-darken-3">
        {{ productsStore.products.length }} Products
      </v-chip>
    </div>

    <!-- Category Filter -->
    <v-sheet color="grey-lighten-4" class="pa-4 rounded-lg mb-6">
      <div class="d-flex align-center flex-wrap">
        <span class="text-subtitle-2 font-weight-medium mr-4">Filter by:</span>
        <v-chip-group v-model="selectedCategory" show-arrows>
          <v-chip
            :color="!selectedCategory ? 'green-darken-2' : undefined"
            :text-color="!selectedCategory ? 'white' : undefined"
            @click="clearFilter"
            class="mr-2"
          >
            All Products
          </v-chip>
          
          <v-chip
            v-for="category in productsStore.categories"
            :key="category.id"
            :value="category.id"
            :color="selectedCategory === category.id ? 'green-darken-2' : undefined"
            :text-color="selectedCategory === category.id ? 'white' : undefined"
            @click="filterByCategory(category.id)"
            class="mr-2"
          >
            {{ category.name }}
          </v-chip>
        </v-chip-group>
      </div>
    </v-sheet>

    <!-- Error Alert -->
    <v-alert
      v-if="productsStore.error"
      type="error"
      closable
      class="mb-4"
      @click:close="productsStore.error = null"
    >
      {{ productsStore.error }}
    </v-alert>

    <!-- Products Grid -->
    <div v-if="!productsStore.loading">
      <v-row v-if="productsStore.products.length > 0">
        <v-col
          v-for="product in productsStore.products"
          :key="product.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <ProductCard :product="product" />
        </v-col>
      </v-row>

      <!-- Empty State -->
      <v-sheet v-else class="pa-12 text-center" color="grey-lighten-4" rounded>
        <v-icon icon="mdi-package-variant" size="64" color="grey-lighten-1" class="mb-4"></v-icon>
        <h3 class="text-h6 text-grey mb-2">No products found</h3>
        <p class="text-body-2 text-grey mb-4">Try selecting a different category</p>
        <v-btn color="green-darken-2" @click="clearFilter">View All Products</v-btn>
      </v-sheet>
    </div>

    <!-- Loading Skeleton -->
    <v-row v-else>
      <v-col v-for="n in 8" :key="n" cols="12" sm="6" md="4" lg="3">
        <v-skeleton-loader type="card" class="rounded-lg"></v-skeleton-loader>
      </v-col>
    </v-row>
  </v-container>
</template>