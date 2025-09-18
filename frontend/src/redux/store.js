import { configureStore } from '@reduxjs/toolkit'
import cartReducer from "../redux/features/cart/cartSLice"

export const store = configureStore({
  reducer: {
    cart:cartReducer
    },
})