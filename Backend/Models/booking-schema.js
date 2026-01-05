import mongoose from "mongoose";

const parkingBookingSchema = new mongoose.Schema(
  {
    checkInTime: {
      type: Date,
      required: true,
      index: true, // fast time-based queries
    },

    checkOutTime: {
      type: Date,
      required: true,
    },

    parkingOptions: {
      outdoorValet: {
        type: Boolean,
        default: false,
      },
      outdoorSelfPark: {
        type: Boolean,
        default: false,
      },
    },

    customerInfo: {
      name: {
        type: String,
        required: true,
        index: true, // search by customer name
      },

      carModel: {
        type: String,
        required: true,
      },

      carMake: {
        type: String,
        required: true,
      },

      color: {
        type: String,
      },

      phone: {
        type: String,
        required: true,
        index: true, // fast lookup by phone
      },
    },
  },
  {
    timestamps: true,
  }
);

/* Compound index for common queries */
parkingBookingSchema.index({
  "customerInfo.phone": 1,
  checkInTime: -1,
});

const ParkingBooking = mongoose.model("ParkingBooking", parkingBookingSchema);
export default ParkingBooking;
