import { useEffect, useState } from 'react'
import { CartContext } from './CartContext.js'

const STORAGE_KEY = 'botiga_vr_cart'

const readCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = (product) => {
    if (product.stock <= 0) return
    setItems((current) => {
      const existing = current.find((item) => item._id === product._id)
      if (!existing) {
        return [
          ...current,
          {
            _id: product._id,
            nom: product.nom,
            preu: product.preu,
            tipus: product.tipus,
            stock: product.stock,
            quantity: 1
          }
        ]
      }
      return current.map((item) =>
        item._id === product._id
          ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
          : item
      )
    })
  }

  const increaseItem = (id) => {
    setItems((current) =>
      current.map((item) =>
        item._id === id
          ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
          : item
      )
    )
  }

  const decreaseItem = (id) => {
    setItems((current) =>
      current.flatMap((item) => {
        if (item._id !== id) return [item]
        return item.quantity > 1 ? [{ ...item, quantity: item.quantity - 1 }] : []
      })
    )
  }

  const removeItem = (id) => {
    setItems((current) => current.filter((item) => item._id !== id))
  }

  const clearCart = () => setItems([])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalCents = items.reduce(
    (sum, item) => sum + Math.round(item.preu * 100) * item.quantity,
    0
  )

  const value = {
    items,
    totalItems,
    totalPrice: totalCents / 100,
    addItem,
    increaseItem,
    decreaseItem,
    removeItem,
    clearCart
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
