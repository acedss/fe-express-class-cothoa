<!-- src/pages/Product.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import api from '@/lib/axios'

// shadcn-vue components
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'

// ✅ Form imports (shadcn-vue)
import {
Form,
FormControl,
FormDescription,
FormField,
FormItem,
FormLabel,
FormMessage,
} from '@/components/ui/form'

import { useForm } from 'vee-validate'
import * as z from 'zod'
import { toTypedSchema } from '@vee-validate/zod'

// schema validation
const formSchema = z.object({
name: z.string().min(2, 'Product name must be at least 2 characters'),
price: z
    .number({ invalid_type_error: 'Price must be a number' })
    .min(1, 'Price must be greater than 0'),
image: z.string().optional(),
category: z.string().optional(),
})

// state
const products = ref<any[]>([])
const loading = ref(true)
const error = ref('')
const dialogOpen = ref(false)
const categories = ref<any[]>([])

// form setup
const form = useForm({
validationSchema: toTypedSchema(formSchema),
initialValues: {
    name: '',
    price: 0,
    image: '',
    category: '',
},
})

// backend call
async function fetchProducts() {
try {
    const { data } = await api.get('/product')
    products.value = data.productList
} catch (err: any) {
    error.value = err.response?.data?.error || 'Error fetching products'
} finally {
    loading.value = false
}
}

// fetch categories on mount
async function fetchCategories() {
try {
    const { data } = await api.get('/category')
    categories.value = data.categoryList
} catch (err: any) {
    error.value = err.response?.data?.error || 'Error fetching categories'
}
}

// handle add
async function onSubmit(values: any) {
try {
    const { data } = await api.post('/product', values)
    products.value.push(data.newProduct)
    dialogOpen.value = false
    form.resetForm()
} catch (err: any) {
    console.error(err)
}
}
onMounted(() => {
    fetchProducts()
    fetchCategories()
})
</script>
</script>

<template>
<div class="p-6 space-y-4">
    <div class="flex items-center justify-between">
    <h1 class="text-3xl font-semibold tracking-tight">Products</h1>

    <!-- Add Product Dialog -->
    <Dialog v-model:open="dialogOpen">
        <DialogTrigger as-child>

        <Button onclick="">Add Product</Button>
        </DialogTrigger>

        <DialogContent class="sm:max-w-lg">
        <DialogHeader>
            <DialogTitle>Add Product</DialogTitle>
        </DialogHeader>

        <!-- ✅ ShadCN-Vue Form -->
        <Form v-slot="{ handleSubmit }" :form="form">
            <form @submit="handleSubmit(onSubmit)" class="space-y-4">
            <!-- Name -->
            <FormField name="name">
                <FormItem>
                <FormLabel>Product Name</FormLabel>
                <FormControl>
                    <Input v-model="form.values.name" placeholder="e.g. iPhone 16" />
                </FormControl>
                <FormDescription>Enter the product name</FormDescription>
                <FormMessage />
                </FormItem>
            </FormField>

            <!-- Price -->
            <FormField name="price">
                <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                    <Input
                    type="number"
                    v-model.number="form.values.price"
                    placeholder="e.g. 1200"
                    />
                </FormControl>
                <FormDescription>Enter the price in USD</FormDescription>
                <FormMessage />
                </FormItem>
            </FormField>

            <!-- Image URL -->
            <FormField name="image">
                <FormItem>
                <FormLabel>Image URL</FormLabel>
                <FormControl>
                    <Input v-model="form.values.image" placeholder="https://..." />
                </FormControl>
                <FormMessage />
                </FormItem>
            </FormField>

            <!-- Category -->
            <FormField name="category">
                <FormItem>
                <FormLabel>Category ID</FormLabel>
                <FormControl>
                    <Input v-model="form.values.category" placeholder="category ObjectId" />
                </FormControl>
                <FormMessage />
                </FormItem>
            </FormField>

            <DialogFooter>
                <Button type="submit" class="w-full mt-4">Add Product</Button>
            </DialogFooter>
            </form>
        </Form>
        </DialogContent>
    </Dialog>
    </div>

    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    <Skeleton v-for="i in 6" :key="i" class="h-48 rounded-lg" />
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    <Card v-for="p in products" :key="p._id" class="hover:shadow-md transition">
        <CardHeader>
        <CardTitle>{{ p.name }}</CardTitle>
        </CardHeader>
        <CardContent>
        <img
            v-if="p.image"
            :src="p.image"
            alt="product"
            class="w-full h-40 object-cover rounded-md mb-2"
        />
        <p class="font-medium">💰 {{ p.price }}</p>   
        <p v-if="p.category" class="text-sm text-muted-foreground">
            Category: {{ p.category.name || p.category }}
        </p>
        </CardContent>
    </Card>
    </div>
</div>
</template>
