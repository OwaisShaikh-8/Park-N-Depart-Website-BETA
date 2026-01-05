import ParkingBooking from "../Models/booking-schema.js";

   export const createBooking = async (req, res) => {
  try {
    const booking = await ParkingBooking.create(req.body);
    console.log('booking route hit');

    res.status(201).json({
      success: true,
      message: "Parking booking created successfully",
      data: booking,
    });
  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

