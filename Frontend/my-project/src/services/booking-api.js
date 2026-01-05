// booking-api.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const bookingApi = createApi({
  reducerPath: "bookingApi", // camelCase
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000/api/booking" }),
  endpoints: (builder) => ({
    getBookings: builder.query({ query: () => "/getbookings" }),
    addBooking: builder.mutation({ query: (data) => ({ url: "/addbookings", method: "POST", body: data }) }),
  }),
});

export const { useGetBookingsQuery, useAddBookingMutation } = bookingApi;
