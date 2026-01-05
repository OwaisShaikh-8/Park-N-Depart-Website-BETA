import express from 'express'
import connectDB from './Config/connectDb.js'
import cors from "cors"

import bookingRoute from "./Routes/booking-routes.js"
const app = express()
const port = 3000

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



connectDB()

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })


app.use("/api/booking",bookingRoute)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
