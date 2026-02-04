import productImage1 from './assets/img/photo-1.jpg'
import productImage2 from './assets/img/photo-2.jpg'
import productImage3 from './assets/img/photo-3.jpg'
import productImage4 from './assets/img/photo-4.jpg'
import productImage5 from './assets/img/photo-5.jpg'
import productImage6 from './assets/img/photo-6.jpg'
import productImage7 from './assets/img/photo-7.jpg'
import productImage8 from './assets/img/photo-8.jpg'
import productImage9 from './assets/img/photo-9.jpg'
import productImage10 from './assets/img/photo-10.jpg'
import productImage11 from './assets/img/photo-11.jpg'
import productImage12 from './assets/img/photo-12.jpg'

export const products = [
  {
    id: '123',
    name: 'Black Wallet',
    price: 60.0,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: productImage1,
    averageRating: 5.0,
  },
  {
    id: '234',
    name: 'iPhone Black',
    price: 120.0,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: productImage2,
    averageRating: 4.8,
  },
  {
    id: '345',
    name: 'Beer Can',
    price: 90.0,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: productImage3,
    averageRating: 4.5,
  },
  // ... other products with corrected data types
]

export const cartItems = []

// Helper function for fallback data
export const getFallbackProducts = () => {
  return products.map((product) => ({
    ...product,
    price: Number(product.price),
    averageRating: Number(product.averageRating),
  }))
}
