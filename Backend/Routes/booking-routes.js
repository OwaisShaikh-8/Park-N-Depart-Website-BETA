import express from "express"
import { createBooking } from "../Controllers/booking-controller.js";

 const router = express.Router();


 router.post("/addbookings", createBooking)

 export default router;