"use client"

import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react"
import { useToast } from "@/hooks/use-toast"

interface CartItem {
  id: string
  name: string
  price: number
  image: string
  slug: string
  quantity: number
  vendorId: string
  vendorName: string
  maxStock: number
}

interface CartState {
  items: CartItem[]
  total: number
  itemCount: number
}

interface CartContextType extends CartState {
  addToCart: (item: Omit<CartItem, "quantity">) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  isLoading: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

type CartAction =
  | { type: "ADD_TO_CART"; payload: Omit<CartItem, "quantity"> }
  | { type: "REMOVE_FROM_CART"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartState }
  | { type: "SET_LOADING"; payload: boolean }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItemIndex = state.items.findIndex((item) => item.id === action.payload.id)

      let updatedItems: CartItem[]

      if (existingItemIndex >= 0) {
        const existingItem = state.items[existingItemIndex]
        const newQuantity = Math.min(existingItem.quantity + 1, existingItem.maxStock)
        
        if (newQuantity === existingItem.quantity) {
          // Already at max stock
          return state
        }

        updatedItems = state.items.map((item, index) =>
          index === existingItemIndex ? { ...item, quantity: newQuantity } : item,
        )
      } else {
        const newItem: CartItem = { ...action.payload, quantity: 1 }
        updatedItems = [...state.items, newItem]
      }

      const total = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0)

      return { items: updatedItems, total, itemCount }
    }

    case "REMOVE_FROM_CART": {
      const updatedItems = state.items.filter((item) => item.id !== action.payload)
      const total = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0)

      return { items: updatedItems, total, itemCount }
    }

    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        return cartReducer(state, { type: "REMOVE_FROM_CART", payload: action.payload.id })
      }

      const updatedItems = state.items.map((item) => {
        if (item.id === action.payload.id) {
          const newQuantity = Math.min(action.payload.quantity, item.maxStock)
          return { ...item, quantity: newQuantity }
        }
        return item
      })

      const total = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0)

      return { items: updatedItems, total, itemCount }
    }

    case "CLEAR_CART":
      return { items: [], total: 0, itemCount: 0 }

    case "LOAD_CART":
      return action.payload

    default:
      return state
  }
}

export function Providers({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0,
    itemCount: 0,
  })
  const [isLoading, setIsLoading] = useReducer(
    (state: boolean, action: { type: "SET_LOADING"; payload: boolean }) => action.payload,
    false
  )
  const { toast } = useToast()

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem("mycommerce-cart")
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart)
          dispatch({ type: "LOAD_CART", payload: parsedCart })
        }
      } catch (error) {
        console.error("Error loading cart from localStorage:", error)
        localStorage.removeItem("mycommerce-cart")
      }
    }

    loadCart()
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("mycommerce-cart", JSON.stringify(state))
    } catch (error) {
      console.error("Error saving cart to localStorage:", error)
    }
  }, [state])

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    const existingItem = state.items.find((cartItem) => cartItem.id === item.id)
    
    if (existingItem && existingItem.quantity >= existingItem.maxStock) {
      toast({
        title: "Cannot add more items",
        description: `Only ${existingItem.maxStock} items available in stock`,
        variant: "destructive",
      })
      return
    }

    dispatch({ type: "ADD_TO_CART", payload: item })
    
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
    })
  }

  const removeFromCart = (id: string) => {
    const item = state.items.find((cartItem) => cartItem.id === id)
    dispatch({ type: "REMOVE_FROM_CART", payload: id })
    
    if (item) {
      toast({
        title: "Removed from cart",
        description: `${item.name} has been removed from your cart.`,
      })
    }
  }

  const updateQuantity = (id: string, quantity: number) => {
    const item = state.items.find((cartItem) => cartItem.id === id)
    
    if (item && quantity > item.maxStock) {
      toast({
        title: "Quantity adjusted",
        description: `Only ${item.maxStock} items available. Quantity adjusted.`,
        variant: "destructive",
      })
      dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity: item.maxStock } })
    } else {
      dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
    }
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart.",
    })
  }

  return (
    <CartContext.Provider
      value={{
        ...state,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a Providers component")
  }
  return context
}
