import { configureStore } from '@reduxjs/toolkit';
import cartReducer from "../redux/features/cart/cartSlice";
import bookApi from '../redux/features/cart/booksapi';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [bookApi.reducerPath]: bookApi.reducer, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(bookApi.middleware),
});
