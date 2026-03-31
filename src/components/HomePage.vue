<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'



const router = useRouter()
const currentSlide = ref(0)
const isVisible = ref(false)

// Hero slides for carousel
const heroSlides = [
  {
    title: 'Quality Farm Inputs Delivered',
    subtitle: 'Premium seeds, fertilizers & equipment for better yields',
    cta: 'Shop Now',
    icon: 'mdi-sprout'
  },
  {
    title: 'Grow More, Earn More',
    subtitle: 'Expert-approved products for maximum productivity',
    cta: 'Explore Products',
    icon: 'mdi-chart-line'
  },
  {
    title: 'From Farm to Your Doorstep',
    subtitle: 'Fast delivery across all 47 counties in Kenya',
    cta: 'Order Today',
    icon: 'mdi-truck-fast'
  }
]

// Stats counter
const stats = [
  { value: '10,000+', label: 'Happy Farmers', icon: 'mdi-account-group' },
  { value: '500+', label: 'Products', icon: 'mdi-package-variant' },
  { value: '47', label: 'Counties Served', icon: 'mdi-map-marker-radius' },
  { value: '24hr', label: 'Delivery', icon: 'mdi-clock-fast' }
]

//products
const featuredProducts = ref([
  { 
    id: 1, 
    name: 'Hybrid Maize Seeds DH02', 
    price: 450, 
    oldPrice: 600,
    image: '', 
    category: 'Seeds', 
    stock: 50,
    badge: 'Best Seller',
    rating: 4.8
  },
  { 
    id: 2, 
    name: 'NPK Fertilizer 23-23-0', 
    price: 2800, 
    oldPrice: 3200,
    image: '', 
    category: 'Fertilizers', 
    stock: 30,
    badge: 'Popular',
    rating: 4.9
  },
  { 
    id: 3, 
    name: '16L Knapsack Sprayer', 
    price: 3500, 
    oldPrice: 4200,
    image: '', 
    category: 'Equipment', 
    stock: 15,
    badge: 'New',
    rating: 4.7
  },
  { 
    id: 4, 
    name: 'Roundup Herbicide 1L', 
    price: 1200, 
    oldPrice: 1500,
    image: '', 
    category: 'Chemicals', 
    stock: 100,
    badge: 'Sale',
    rating: 4.6
  }
])

// Categories of main products
const categories = ref([
  { id: 1, name: 'Seeds', icon: 'mdi-seed', color: 'green-lighten-4', count: '45 Products' },
  { id: 2, name: 'Fertilizers', icon: 'mdi-sack', color: 'amber-lighten-4', count: '32 Products' },
  { id: 3, name: 'Pesticides', icon: 'mdi-spray', color: 'red-lighten-4', count: '28 Products' },
  { id: 4, name: 'Equipment', icon: 'mdi-tools', color: 'blue-lighten-4', count: '56 Products' },
  { id: 5, name: 'Animal Feed', icon: 'mdi-barley', color: 'orange-lighten-4', count: '24 Products' },
  { id: 6, name: 'Irrigation', icon: 'mdi-water', color: 'cyan-lighten-4', count: '18 Products' }
])

// reviews
const testimonials = ref([
  {
    name: 'John Kamau',
    location: 'Nakuru County',
    image: '',
    text: 'FarmShop transformed my farming. The quality of seeds is exceptional and delivery is always on time!',
    rating: 5
  },
  {
    name: 'Grace Ochieng',
    location: 'Kisumu County',
    image: '',
    text: 'Best prices I have found. The fertilizers have significantly improved my crop yields this season.',
    rating: 5
  },
  {
    name: 'Peter Mwangi',
    location: 'Kiambu County',
    image: '',
    text: 'Excellent customer service. They helped me choose the right pesticides for my tomato farm.',
    rating: 5
  }
])

// Auto-rotate hero slides
let slideInterval
onMounted(() => {
  isVisible.value = true
  slideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % heroSlides.length
  }, 5000)
})

onUnmounted(() => {
  clearInterval(slideInterval)
})

function goToProducts() {
  router.push('/products')
}

function goToCategory(categoryId) {
  router.push(`/products?category=${categoryId}`)
}

function addToCart(product, event) {
  // Add animation effect
  const btn = event.target
  btn.classList.add('added')
  setTimeout(() => btn.classList.remove('added'), 1000)
  alert(`${product.name} added to cart!`)
}

function nextSlide() {
  currentSlide.value = (currentSlide.value + 1) % heroSlides.length
}

function prevSlide() {
  currentSlide.value = (currentSlide.value - 1 + heroSlides.length) % heroSlides.length
}
</script>

<template>
  <div class="home-container">
    <!-- Animated Hero Section -->
    <section class="hero-section">
      <v-container class="fill-height">
        <v-row align="center" justify="center">
          <v-col cols="12" md="10" lg="8" class="text-center text-white hero-content">
            <!-- Animated Icon -->
            <div class="hero-icon mb-6">
              <v-icon :icon="heroSlides[currentSlide].icon" size="80" color="white"></v-icon>
            </div>
            
            <!-- Animated Title -->
            <transition name="fade-slide" mode="out-in">
              <h1 :key="currentSlide" class="text-h2 font-weight-bold mb-4 hero-title">
                {{ heroSlides[currentSlide].title }}
              </h1>
            </transition>
            
            <!-- Animated Subtitle -->
            <transition name="fade" mode="out-in">
              <p :key="currentSlide" class="text-h6 mb-8 hero-subtitle opacity-90">
                {{ heroSlides[currentSlide].subtitle }}
              </p>
            </transition>
            
            <!-- CTA Buttons -->
            <div class="hero-buttons">
              <v-btn 
                color="white" 
                size="x-large" 
                class="text-green-darken-3 font-weight-bold px-8 mr-4 hero-btn-primary"
                @click="goToProducts"
                elevation="4"
              >
                {{ heroSlides[currentSlide].cta }}
              </v-btn>
              <v-btn 
                variant="outlined" 
                color="white" 
                size="x-large"
                class="hero-btn-secondary"
                to="/register"
              >
                Create Account
              </v-btn>
            </div>
            
            <!-- Slide Indicators -->
            <div class="slide-indicators mt-8">
              <v-btn
                v-for="(slide, index) in heroSlides"
                :key="index"
                icon
                size="small"
                :color="currentSlide === index ? 'white' : 'white'"
                :variant="currentSlide === index ? 'flat' : 'text'"
                class="mx-1 indicator-dot"
                @click="currentSlide = index"
              >
                <v-icon size="12">{{ currentSlide === index ? 'mdi-circle' : 'mdi-circle-outline' }}</v-icon>
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>
      
      <!-- Background Animation -->
      <div class="hero-bg-animation">
        <div class="floating-shape shape-1"></div>
        <div class="floating-shape shape-2"></div>
        <div class="floating-shape shape-3"></div>
      </div>
    </section>

    <!-- Stats Bar -->
    <v-sheet color="green-darken-2" class="stats-bar py-6">
      <v-container>
        <v-row>
          <v-col 
            v-for="stat in stats" 
            :key="stat.label"
            cols="6"
            md="3"
            class="text-center text-white"
          >
            <div class="stat-item">
              <v-icon :icon="stat.icon" size="36" class="mb-2 stat-icon"></v-icon>
              <div class="text-h4 font-weight-bold stat-value">{{ stat.value }}</div>
              <div class="text-body-2 opacity-80">{{ stat.label }}</div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-sheet>

    <!-- Categories Section -->
    <section class="categories-section py-16">
      <v-container>
        <div class="section-header text-center mb-12">
          <v-chip color="green-lighten-4" text-color="green-darken-3" class="mb-4">Browse Categories</v-chip>
          <h2 class="text-h3 font-weight-bold mb-3">Shop by Category</h2>
          <p class="text-body-1 text-grey max-width-600 mx-auto">
            Find everything you need for your farm from our wide range of quality products
          </p>
        </div>
        
        <v-row>
          <v-col 
            v-for="category in categories" 
            :key="category.id"
            cols="6"
            sm="4"
            md="2"
          >
            <v-hover v-slot="{ isHovering, props }">
              <v-card
                v-bind="props"
                @click="goToCategory(category.id)"
                :class="['category-card text-center pa-6 cursor-pointer h-100', { 'elevated': isHovering }]"
                :color="category.color"
                flat
              >
                <div class="category-icon-wrapper mb-4">
                  <v-icon :icon="category.icon" size="48" color="green-darken-3"></v-icon>
                </div>
                <h3 class="text-h6 font-weight-bold mb-1">{{ category.name }}</h3>
                <p class="text-caption text-grey">{{ category.count }}</p>
                
                <v-fade-transition>
                  <v-btn
                    v-if="isHovering"
                    color="green-darken-2"
                    size="small"
                    class="mt-2"
                    variant="elevated"
                  >
                    Explore
                  </v-btn>
                </v-fade-transition>
              </v-card>
            </v-hover>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Featured Products -->
    <section class="products-section py-16 bg-grey-lighten-4">
      <v-container>
        <div class="section-header d-flex justify-space-between align-center mb-12 flex-wrap">
          <div>
            <v-chip color="orange-lighten-4" text-color="orange-darken-3" class="mb-2">Special Offers</v-chip>
            <h2 class="text-h3 font-weight-bold">Featured Products</h2>
          </div>
          <v-btn 
            variant="outlined" 
            color="green-darken-2" 
            @click="goToProducts"
            append-icon="mdi-arrow-right"
            class="mt-2 mt-sm-0"
          >
            View All Products
          </v-btn>
        </div>

        <v-row>
          <v-col 
            v-for="product in featuredProducts" 
            :key="product.id"
            cols="12"
            sm="6"
            md="3"
          >
            <v-hover v-slot="{ isHovering, props }">
              <v-card
                v-bind="props"
                class="product-card h-100"
                :elevation="isHovering ? 8 : 2"
              >
                <!-- Badge -->
                <v-chip
                  :color="product.badge === 'Sale' ? 'red' : product.badge === 'New' ? 'blue' : 'orange'"
                  text-color="white"
                  size="small"
                  class="product-badge"
                >
                  {{ product.badge }}
                </v-chip>

                <!-- Product Image -->
                <div class="product-image-wrapper">
                  <v-img 
                    :src="product.image || '/placeholder.jpg'" 
                    height="220"
                    cover
                    class="product-image"
                  >
                    <template v-slot:placeholder>
                      <v-row align="center" justify="center" class="fill-height bg-grey-lighten-3">
                        <v-icon icon="mdi-package-variant" size="64" color="grey-lighten-1"></v-icon>
                      </v-row>
                    </template>
                  </v-img>
                  
                  <!-- Quick Actions Overlay -->
                  <v-fade-transition>
                    <div v-if="isHovering" class="product-overlay">
                      <v-btn
                        color="white"
                        icon="mdi-eye"
                        class="mr-2"
                        @click.stop="router.push(`/products/${product.id}`)"
                      ></v-btn>
                      <v-btn
                        color="green-darken-2"
                        icon="mdi-cart-plus"
                        @click.stop="addToCart(product)"
                      ></v-btn>
                    </div>
                  </v-fade-transition>
                </div>
                
                <v-card-text class="pt-4">
                  <!-- Rating -->
                  <div class="d-flex align-center mb-2">
                    <v-rating
                      :model-value="product.rating"
                      color="amber"
                      density="compact"
                      size="small"
                      readonly
                      half-increments
                    ></v-rating>
                    <span class="text-caption text-grey ml-2">({{ product.rating }})</span>
                  </div>
                  
                  <!-- Category -->
                  <v-chip size="x-small" color="grey-lighten-2" class="mb-2">
                    {{ product.category }}
                  </v-chip>
                  
                  <!-- Name -->
                  <h3 class="text-subtitle-1 font-weight-bold text-truncate mb-2">
                    {{ product.name }}
                  </h3>
                  
                  <!-- Price -->
                  <div class="d-flex align-center">
                    <span class="text-h6 font-weight-bold text-green-darken-2">
                      KES {{ product.price }}
                    </span>
                    <span v-if="product.oldPrice" class="text-body-2 text-grey text-decoration-line-through ml-2">
                      KES {{ product.oldPrice }}
                    </span>
                  </div>
                </v-card-text>
                
                <v-card-actions class="px-4 pb-4">
                  <v-btn
                    block
                    color="green-darken-2"
                    variant="elevated"
                    @click="addToCart(product)"
                    :disabled="product.stock === 0"
                  >
                    Add to Cart
                  </v-btn>
                </v-card-actions>
              </v-card>
            </v-hover>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Why Choose Us -->
    <section class="why-us-section py-16">
      <v-container>
        <v-row align="center">
          <v-col cols="12" md="6" class="mb-8 mb-md-0">
            <v-img
              src="/farmer-image.jpg"
              height="500"
              cover
              class="rounded-xl"
            >
              <template v-slot:placeholder>
                <v-row align="center" justify="center" class="fill-height bg-green-lighten-4">
                  <v-icon icon="mdi-account-hard-hat" size="120" color="green-darken-2"></v-icon>
                </v-row>
              </template>
            </v-img>
          </v-col>
          
          <v-col cols="12" md="6" class="pl-md-8">
            <v-chip color="green-lighten-4" text-color="green-darken-3" class="mb-4">Why FarmShop</v-chip>
            <h2 class="text-h3 font-weight-bold mb-6">Trusted by Farmers Across Kenya</h2>
            
            <div class="feature-list">
              <div 
                v-for="(feature, index) in [
                  { icon: 'mdi-certificate', title: 'Certified Products', desc: 'All products meet Kenya Bureau of Standards' },
                  { icon: 'mdi-truck-delivery-outline', title: 'Free Delivery', desc: 'Free shipping on orders above KES 5,000' },
                  { icon: 'mdi-headset', title: 'Expert Support', desc: 'Access to agronomists and farming experts' },
                  { icon: 'mdi-refresh', title: 'Easy Returns', desc: '30-day return policy for unused products' }
                ]"
                :key="index"
                class="feature-item d-flex mb-6"
              >
                <v-avatar color="green-lighten-4" size="56" class="mr-4 flex-shrink-0">
                  <v-icon :icon="feature.icon" color="green-darken-2" size="28"></v-icon>
                </v-avatar>
                <div>
                  <h4 class="text-h6 font-weight-bold mb-1">{{ feature.title }}</h4>
                  <p class="text-body-2 text-grey">{{ feature.desc }}</p>
                </div>
              </div>
            </div>
            
            <v-btn 
              color="green-darken-2" 
              size="large" 
              @click="goToProducts"
              class="mt-4"
            >
              Start Shopping
              <v-icon end icon="mdi-arrow-right"></v-icon>
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Testimonials -->
    <section class="testimonials-section py-16 bg-green-darken-3 text-white">
      <v-container>
        <div class="text-center mb-12">
          <v-chip color="white" text-color="green-darken-3" class="mb-4">Testimonials</v-chip>
          <h2 class="text-h3 font-weight-bold">What Farmers Say</h2>
        </div>
        
        <v-row>
          <v-col 
            v-for="testimonial in testimonials" 
            :key="testimonial.name"
            cols="12"
            md="4"
          >
            <v-card class="testimonial-card h-100 pa-6" color="white" elevation="4">
              <div class="d-flex align-center mb-4">
                <v-avatar color="green-lighten-4" size="56" class="mr-4">
                  <v-icon icon="mdi-account" color="green-darken-2" size="32"></v-icon>
                </v-avatar>
                <div>
                  <h4 class="text-h6 font-weight-bold text-grey-darken-3">{{ testimonial.name }}</h4>
                  <p class="text-body-2 text-grey">{{ testimonial.location }}</p>
                </div>
              </div>
              
              <v-rating
                :model-value="testimonial.rating"
                color="amber"
                density="compact"
                size="small"
                readonly
                class="mb-3"
              ></v-rating>
              
              <p class="text-body-1 text-grey-darken-2 italic">"{{ testimonial.text }}"</p>
              
              <v-icon icon="mdi-format-quote-close" size="40" color="green-lighten-4" class="quote-icon"></v-icon>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Newsletter / CTA -->
    <section class="cta-section py-16">
      <v-container>
        <v-card class="cta-card text-center pa-12" color="green-darken-2" elevation="8">
          <v-icon icon="mdi-email-newsletter" size="64" color="white" class="mb-4"></v-icon>
          <h2 class="text-h3 font-weight-bold text-white mb-4">Get Farming Tips & Offers</h2>
          <p class="text-h6 text-white opacity-90 mb-8 max-width-600 mx-auto">
            Subscribe to our newsletter for seasonal farming advice, exclusive deals, and new product alerts.
          </p>
          
          <v-row justify="center">
            <v-col cols="12" sm="8" md="6">
              <v-text-field
                placeholder="Enter your email"
                variant="solo"
                bg-color="white"
                hide-details
                class="mb-4"
                append-inner-icon="mdi-send"
              ></v-text-field>
              <v-btn 
                color="white" 
                size="x-large"
                class="text-green-darken-2 font-weight-bold"
                block
              >
                Subscribe Now
              </v-btn>
            </v-col>
          </v-row>
        </v-card>
      </v-container>
    </section>

    <!-- Footer Spacer -->
    <div class="py-8"></div>
  </div>
</template>

<style scoped>
/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #388E3C 100%);
  min-height: 90vh;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-icon {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.8; }
}

.hero-title {
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  animation: fadeInUp 0.8s ease-out;
}

.hero-subtitle {
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-buttons {
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.hero-btn-primary {
  transition: transform 0.3s, box-shadow 0.3s;
}

.hero-btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.2) !important;
}

/* Background Animation */
.hero-bg-animation {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1;
}

.floating-shape {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,0.05);
  animation: float 20s infinite ease-in-out;
}

.shape-1 {
  width: 300px;
  height: 300px;
  top: -100px;
  right: -100px;
  animation-delay: 0s;
}

.shape-2 {
  width: 200px;
  height: 200px;
  bottom: 10%;
  left: -50px;
  animation-delay: 5s;
}

.shape-3 {
  width: 150px;
  height: 150px;
  top: 40%;
  right: 20%;
  animation-delay: 10s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(30px, -30px) rotate(120deg); }
  66% { transform: translate(-20px, 20px) rotate(240deg); }
}

/* Transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.5s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Stats Bar */
.stats-bar {
  position: relative;
  z-index: 3;
  margin-top: -40px;
  border-radius: 16px 16px 0 0;
}

.stat-item {
  transition: transform 0.3s;
}

.stat-item:hover {
  transform: translateY(-5px);
}

.stat-icon {
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

/* Categories */
.categories-section {
  background: linear-gradient(to bottom, #ffffff 0%, #f5f5f5 100%);
}

.category-card {
  transition: all 0.3s ease;
  border-radius: 16px !important;
}

.category-card.elevated {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1) !important;
}

.category-icon-wrapper {
  transition: transform 0.3s;
}

.category-card:hover .category-icon-wrapper {
  transform: scale(1.1) rotate(5deg);
}

/* Products */
.products-section {
  background: linear-gradient(135deg, #f5f5f5 0%, #e8f5e9 100%);
}

.product-card {
  border-radius: 16px !important;
  overflow: hidden;
  transition: all 0.3s ease;
}

.product-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
}

.product-image-wrapper {
  position: relative;
  overflow: hidden;
}

.product-image {
  transition: transform 0.5s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(2px);
}

/* Why Us */
.why-us-section {
  background: white;
}

.feature-item {
  transition: transform 0.3s;
}

.feature-item:hover {
  transform: translateX(10px);
}

/* Testimonials */
.testimonials-section {
  position: relative;
}

.testimonial-card {
  border-radius: 16px !important;
  position: relative;
  overflow: hidden;
}

.quote-icon {
  position: absolute;
  bottom: -10px;
  right: -10px;
  opacity: 0.5;
}

/* CTA */
.cta-section {
  background: linear-gradient(to bottom, #f5f5f5 0%, #ffffff 100%);
}

.cta-card {
  border-radius: 24px !important;
  background: linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%) !important;
}

/* Utilities */
.max-width-600 {
  max-width: 600px;
}

.italic {
  font-style: italic;
}

/* Responsive */
@media (max-width: 600px) {
  .hero-title {
    font-size: 2rem !important;
  }
  
  .stats-bar {
    margin-top: 0;
    border-radius: 0;
  }
}
</style>