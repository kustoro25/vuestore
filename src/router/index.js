import { createRouter, createWebHistory } from 'vue-router'
import Product from '../views/product/Index.vue'
import ProductDetail from '../views/product/Detail.vue'
import Cart from '../views/cart/Index.vue'
import NotFound from '../views/errors/404.vue'

const routes = [
  {
    path: '/',
    name: 'product',
    component: Product,
  },
  {
    path: '/product/:id',
    name: 'product-detail',
    component: ProductDetail,
    props: true,
  },
  {
    path: '/cart',
    name: 'cart',
    component: Cart,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
