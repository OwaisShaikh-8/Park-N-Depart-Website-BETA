import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  checkInTime: "",
  checkOutTime: "",
  parkingOptions: {
    outdoorValet: false,
    outdoorSelfPark: false,
  },
  customerInfo: {
    name: "",
    carModel: "",
    carMake: "",
    color:"",
    phone: "",
  },
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setBookingTime(state, action) {
      state.checkInTime = action.payload.checkInTime;
      state.checkOutTime = action.payload.checkOutTime;
    },

    setParkingOption(state, action) {
      const { option, value } = action.payload;
      state.parkingOptions[option] = value;
    },

    setCustomerInfo(state, action) {
      state.customerInfo = {
        ...state.customerInfo,
        ...action.payload,
      };
    },

    resetBooking() {
      return initialState;
    },
  },
});

export const {
  setBookingTime,
  setParkingOption,
  setCustomerInfo,
  resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;
