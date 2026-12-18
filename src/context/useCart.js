import { useContext } from 'react'
import { CartContext } from './CartContext.js'

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart s'ha d'utilitzar dins d'un CartProvider")
  }
  return context
}
