import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userFeatures';

export const store = configureStore({
  reducer: {
    users: userReducer,
  },
});