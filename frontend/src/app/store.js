import { configureStore } from '@reduxjs/toolkit'
import fileReducer from '../features/fileSlice'

const store = configureStore({
  reducer: {
    file: fileReducer,
  },
})

export default store
