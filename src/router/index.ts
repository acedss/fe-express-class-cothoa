import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/pages/Home.vue';
import Login from '@/pages/Login.vue';
import Product from '@/pages/Product.vue';
import Category from '@/pages/Category.vue';
import Register from '@/pages/Register.vue';

const routes = [
    { path: '/', component: Home },
    { path: '/login', component: Login },
    { path: '/product', component: Product },
    { path: '/category', component: Category },
    { path: '/register', component: Register },
]

export default createRouter({
    history: createWebHistory(),
    routes
})