<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api';

const orders = ref([]);
const loading = ref(true);

const statusColors = {
  pending: 'orange',
  processing: 'blue',
  shipped: 'purple',
  delivered: 'green',
  cancelled: 'red'
};

onMounted(async () => {
  try {
    const response = await api.get('/orders');
    orders.value = response.data;
  } catch (error) {
    console.error('Failed to fetch orders:', error);
  } finally {
    loading.value = false;
  }
});

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-KE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}
</script>

<template>
  <v-container class="py-6">
    <h1 class="text-h4 mb-6">My Orders</h1>
    
    <v-skeleton-loader v-if="loading" type="article" v-for="n in 3" :key="n"></v-skeleton-loader>
    
    <div v-else-if="orders.length === 0" class="text-center py-10">
      <v-icon icon="mdi-package-variant-closed" size="64" color="grey-lighten-1"></v-icon>
      <p class="text-h6 text-grey mt-4">No orders yet</p>
      <v-btn to="/products" color="green-darken-2" class="mt-4">Start Shopping</v-btn>
    </div>
    
    <v-row v-else>
      <v-col v-for="order in orders" :key="order.id" cols="12" class="mb-4">
        <v-card>
          <v-card-title class="d-flex justify-space-between align-center">
            <span>Order #{{ order.id }}</span>
            <v-chip :color="statusColors[order.status]" size="small">
              {{ order.status }}
            </v-chip>
          </v-card-title>
          
          <v-card-subtitle>
            Placed on {{ formatDate(order.created_at) }}
          </v-card-subtitle>
          
          <v-card-text>
            <v-list density="compact">
              <v-list-item v-for="item in order.items" :key="item.id">
                <template v-slot:prepend>
                  <v-avatar size="40">
                    <v-img :src="item.product?.image || '/placeholder.jpg'"></v-img>
                  </v-avatar>
                </template>
                <v-list-item-title>{{ item.product?.name }}</v-list-item-title>
                <v-list-item-subtitle>
                  Qty: {{ item.quantity }} × KES {{ item.price }}
                </v-list-item-subtitle>
                <template v-slot:append>
                  KES {{ item.quantity * item.price }}
                </template>
              </v-list-item>
            </v-list>
            
            <v-divider class="my-3"></v-divider>
            
            <div class="d-flex justify-space-between align-center">
              <div>
                <p class="text-body-2 text-grey">Delivery to: {{ order.delivery_address }}</p>
                <p class="text-body-2 text-grey">Phone: {{ order.phone }}</p>
              </div>
              <div class="text-h6 font-weight-bold text-green-darken-2">
                Total: KES {{ order.total_amount }}
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>