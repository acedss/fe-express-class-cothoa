<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import api from '@/lib/axios'

const loggedIn = ref(false)
const username = ref('')
const router = useRouter()

async function checkSession() {
  try {
    // optional: backend route like /auth/me
    const { data } = await api.get('/auth/me')
    if (data.username) {
      loggedIn.value = true
      username.value = data.username
    }
  } catch {
    loggedIn.value = false
  }
}

async function logout() {
  try {
    await api.get('/auth/logout')
    loggedIn.value = false
    username.value = ''
    router.push('/login')
  } catch (err) {
    console.error('Logout failed', err)
  }
}

onMounted(() => checkSession())
</script>

<template>
  <div>
    <nav class="flex items-center gap-6 p-4 border-b bg-background text-foreground">
      <RouterLink to="/" class="hover:underline">Home</RouterLink>
      <RouterLink to="/product" class="hover:underline">Products</RouterLink>
      <RouterLink to="/category" class="hover:underline">Categories</RouterLink>

      <div class="ml-auto flex items-center gap-4">
        <template v-if="loggedIn">
          <span class="text-sm">👋 Hi, {{ username }}</span>
          <button
            @click="logout"
            class="px-3 py-1 border rounded hover:bg-muted"
          >
            Logout
          </button>
        </template>
        <template v-else>
          <RouterLink to="/login" class="hover:underline">Login</RouterLink>
          <RouterLink to="/register" class="hover:underline">Register</RouterLink>
        </template>
      </div>
    </nav>

    <main class="p-6">
      <RouterView />
    </main>
    <footer>
      <p class="text-center text-sm text-muted-foreground py-4">
        &copy; 2024 My Vue App
      </p>
    </footer>
  </div>
</template>
