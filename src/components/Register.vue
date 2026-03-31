<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'

const router = useRouter()

// Kenyan counties list
const kenyanCounties = [
  'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 'Garissa',
  'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho', 'Kiambu', 'Kilifi',
  'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale', 'Laikipia', 'Lamu', 'Machakos',
  'Makueni', 'Mandera', 'Marsabit', 'Meru', 'Migori', 'Mombasa', 'Murang\'a',
  'Nairobi', 'Nakuru', 'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri',
  'Samburu', 'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia',
  'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot'
]

const form = ref({
  name: '',
  email: '',
  phone: '',
  county: '',
  deliveryAddress: '',
  password: '',
  password_confirmation: '',
  role_id: ''
})

const userImage = ref(null)
const loading = ref(false)
const error = ref('')
const success = ref('')
const showPassword = ref(false)

const rules = {
  required: v => !!v || 'Required',
  email: v => /.+@.+\..+/.test(v) || 'Valid email required',
  minLength: v => v.length >= 4 || 'Min 4 characters',
  maxLength: v => v.length <= 15 || 'Max 15 characters',
  matchPassword: v => v === form.value.password || 'Passwords must match'
}

function handleImageUpload(event) {
  userImage.value = event.target.files[0]
}

async function handleRegister() {
  loading.value = true
  error.value = ''
  success.value = ''

  try {
    const formData = new FormData()
    formData.append('name', form.value.name)
    formData.append('email', form.value.email)
    formData.append('phone', form.value.phone)
    formData.append('county', form.value.county)
    formData.append('password', form.value.password)
    formData.append('password_confirmation', form.value.password_confirmation)
    
    if (form.value.role_id) {
      formData.append('role_id', form.value.role_id)
    }
    
    if (userImage.value) {
      formData.append('user_image', userImage.value)
    }

    const response = await api.post('/register', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    success.value = response.data.message || 'Registration successful! Please check your email to verify your account.'
    
    setTimeout(() => {
      router.push('/login')
    }, 3000)

  } catch (err) {
    if (err.response?.data?.errors) {
      const errors = err.response.data.errors
      error.value = Object.values(errors).flat().join(', ')
    } else {
      error.value = err.response?.data?.message || err.response?.data?.Error || 'Registration failed. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-container class="py-8">
    <v-row justify="center">
      <v-col cols="12" sm="8" md="6" lg="5">
        <v-card class="pa-6" elevation="4">
          <v-card-title class="text-h5 text-center mb-4">
            Create FarmShop Account
          </v-card-title>

          <v-alert v-if="success" type="success" class="mb-4" closable>
            {{ success }}
          </v-alert>

          <v-alert v-if="error" type="error" class="mb-4" closable @click:close="error = ''">
            {{ error }}
          </v-alert>

          <v-form @submit.prevent="handleRegister">
            <!-- Name -->
            <v-text-field
              v-model="form.name"
              label="Full Name"
              :rules="[rules.required]"
              required
              variant="outlined"
              class="mb-3"
              maxlength="40"
            ></v-text-field>

            <!-- Email -->
            <v-text-field
              v-model="form.email"
              label="Email"
              type="email"
              :rules="[rules.required, rules.email]"
              required
              variant="outlined"
              class="mb-3"
            ></v-text-field>

            <!-- Phone -->
            <v-text-field
              v-model="form.phone"
              label="Phone Number"
              :rules="[rules.required]"
              required
              variant="outlined"
              class="mb-3"
            ></v-text-field>

            <!-- County Dropdown -->
            <v-select
              v-model="form.county"
              :items="kenyanCounties"
              label="Select County"
              :rules="[rules.required]"
              required
              variant="outlined"
              class="mb-3"
              prepend-inner-icon="mdi-map-marker"
              clearable
            ></v-select>

            <!-- Delivery Address -->
            <v-textarea
              v-model="form.deliveryAddress"
              label="Delivery Address"
              variant="outlined"
              rows="2"
              class="mb-3"
            ></v-textarea>

            <!-- Profile Image -->
            <v-file-input
              v-model="userImage"
              label="Profile Image (Optional)"
              accept="image/png, image/jpeg, image/jpg"
              variant="outlined"
              class="mb-3"
              @change="handleImageUpload"
              prepend-icon="mdi-camera"
            ></v-file-input>

            <!-- Password -->
            <v-text-field
              v-model="form.password"
              label="Password"
              :type="showPassword ? 'text' : 'password'"
              :rules="[rules.required, rules.minLength, rules.maxLength]"
              required
              variant="outlined"
              class="mb-3"
              hint="4-15 characters"
            ></v-text-field>

            <!-- Confirm Password -->
            <v-text-field
              v-model="form.password_confirmation"
              label="Confirm Password"
              :type="showPassword ? 'text' : 'password'"
              :rules="[rules.required, rules.matchPassword]"
              required
              variant="outlined"
              class="mb-3"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="showPassword = !showPassword"
            ></v-text-field>

            <v-btn
              type="submit"
              color="green-darken-2"
              block
              size="large"
              :loading="loading"
              :disabled="loading"
            >
              Register
            </v-btn>
          </v-form>

          <v-card-text class="text-center mt-4">
            Already have an account?
            <router-link to="/login" class="text-green-darken-2">Login here</router-link>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>