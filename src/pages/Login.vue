<script setup lang="ts">
import { ref } from 'vue'
import api from '@/lib/axios'
import { Button } from '@/components/ui/button'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const message = ref('')
const loading = ref(false)

const router = useRouter()

async function loginUser() {
loading.value = true
message.value = ''
console.log(username.value, password.value)
try {
    const { data } = await api.post('/auth/login', {
    username: username.value,
    password: password.value
    })
    message.value = `✅ Logged in as ${data.username}`
    // after login, navigate to home or products
    setTimeout(() => router.push('/product'), 800)
} catch (error: any) {
    message.value = error.response?.data?.error || 'Login failed ❌'
} finally {
    loading.value = false
}
}
</script>

<template>
<div class="max-w-md mx-auto mt-20 p-6 border rounded-lg shadow-sm">
    <h1 class="text-2xl font-bold mb-4">Login</h1>
    <input
    v-model="username"
    placeholder="Username"
    class="w-full p-2 mb-3 border rounded"
    />
    <input
    v-model="password"
    type="password"
    placeholder="Password"
    class="w-full p-2 mb-3 border rounded"
    />
    <Button @click="loginUser" :disabled="loading" class="w-full">
    {{ loading ? 'Logging in...' : 'Login' }}
    </Button>
    <p class="mt-3 text-sm text-center text-muted-foreground">{{ message }}</p>
</div>
</template>
