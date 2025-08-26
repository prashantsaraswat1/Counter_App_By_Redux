import { configureStore } from '@reduxjs/toolkit'
import counterReducer from "./slices/CounterSlice";

export const store = configureStore({
  reducer : {
    counter: counterReducer  // Here we defining a single slice whose name is counter.
  },
})

// Here we created a Global or Centralized store by the help of configureStore function()
// Here we just copy the above code from redux docs.