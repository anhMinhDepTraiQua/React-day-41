import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import productReducer from './features/product/productSlice'
import { productApi } from './services/product'


const store = configureStore({
reducer: {
product: productReducer,
[productApi.reducerPath]: productApi.reducer,
},
middleware: (getDefaultMiddleware) =>
getDefaultMiddleware().concat(productApi.middleware),
})


setupListeners(store.dispatch)


export default store