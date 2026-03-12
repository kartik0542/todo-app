import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import productReducer from './slices/productSlice'
import todoReducer from './slices/todoSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    todos: todoReducer,
  }
})

export default store