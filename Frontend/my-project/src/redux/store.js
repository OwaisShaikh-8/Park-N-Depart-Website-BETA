import { configureStore } from "@reduxjs/toolkit";
import bookingReducer from "../redux/slice/bookingSlice.js";

export const store = configureStore({
  reducer: {
    booking: bookingReducer,
  },
});
