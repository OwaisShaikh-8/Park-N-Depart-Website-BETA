import { configureStore } from "@reduxjs/toolkit";
import bookingReducer from "../redux/slice/bookingSlice.js";
import { bookingApi } from "../services/booking-api.js";

export const store = configureStore({
  reducer: {
    booking: bookingReducer,
    [bookingApi.reducerPath]: bookingApi.reducer,
    // [userApi.reducerPath]: userApi.reducer, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(bookingApi.middleware)
      // .concat(userApi.middleware),
});
