import { configureStore } from '@reduxjs/toolkit'


export const store = configureStore({
  reducer: {},

import cartReducer from "../redux/features/cart/cartSlice"

export const store = configureStore({
  reducer: {
    cart:cartReducer
    },

})