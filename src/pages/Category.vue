<script setup lang="ts">
import { Button } from '@/components/ui/button'
</script>

<template>
<section class="text-center py-20">
    <h1 class="text-4xl font-bold mb-4">Welcome to Your Vue + ShadCN App</h1>
    <p class="text-muted-foreground mb-8">
    Navigate using the links above or start exploring products below.
    </p>
    <Button asChild>
    <RouterLink to="/product">View Products</RouterLink>
    </Button>
</section>
</template>
