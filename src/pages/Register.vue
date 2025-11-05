<script setup lang="ts">
import { ref } from 'vue'
import api from '@/lib/axios'
import { Button } from '@/components/ui/button'

// form data
const username = ref('')
const password = ref('')
const message = ref('')
const loading = ref(false)

async function registerUser() {
loading.value = true
message.value = ''
try {
    const { data } = await api.post('/auth/register', {
    username: username.value,
    password: password.value
    })
    message.value = `✅ Registered as ${data.username}`
    username.value = ''
    password.value = ''
    // redirect to login after registration
    setTimeout(() => {
        window.location.href = '/login'
    }, 800)
} catch (error: any) {
    message.value = error.response?.data?.error || 'Registration failed ❌'
} finally {
    loading.value = false
}
}
</script>

<template>
<div class="max-w-md mx-auto mt-20 p-6 border rounded-lg shadow-sm">
    <h1 class="text-2xl font-bold mb-4">Register</h1>
    <input
    v-model="username"
    placeholder="Username"
    class="w-full p-2 mb-3 border rounded"
    />
    <input p
    v-model="password"
    type="password"
    placeholder="Password"
    class="w-full p-2 mb-3 border rounded"
    />
    <Button @click="registerUser" :disabled="loading" class="w-full">
    {{ loading ? 'Registering...' : 'Register' }}
    </Button>
    <p class="mt-3 text-sm text-center text-muted-foreground">{{ message }}</p>
</div>
</template>
