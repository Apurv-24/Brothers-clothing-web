export type Category = 'all' | 'men' | 'women' | 'accessories'

export interface Product {
  id: string
  name: string
  slug: string
  price: number
  originalPrice?: number
  category: Exclude<Category, 'all'>
  description: string
  details: string[]
  sizes: string[]
  colors: { name: string; hex: string }[]
  images: string[]
  tags: string[]
  featured?: boolean
  newArrival?: boolean
  rating: number
  reviewCount: number
}

export interface CartItem {
  productId: string
  size: string
  color: string
  quantity: number
}
