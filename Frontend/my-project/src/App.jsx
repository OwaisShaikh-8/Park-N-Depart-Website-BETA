import React from "react";
import { BrowserRouter, Routes, Route, createBrowserRouter,RouterProvider } from "react-router-dom"; // Correct import
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/public/Home";
import Book from "./pages/public/Book";
import Payment from "./pages/public/Payment";
import ReservationComplete from "./pages/public/ReservationComplete";
import Faq from "./pages/public/Faq";
import Blogs from "./pages/public/Blogs";
import ContactUs from "./pages/public/ContactUs";
import Dashboard from "./pages/private/Dashboard";
import DashMain from "./pages/private/DashMain";
import Reservations from "./pages/private/Reservations";
import Packages from "./pages/private/Packages";
import Reports from "./pages/private/Reports";
import TaxesAndFees from "./pages/private/TaxesAndFees";

function App() {

  const router = createBrowserRouter([

   {
        path: "/dashboard",
        element:<Dashboard/>,
        children:[
          { index: true, element: <DashMain /> },
          { path: "reservations", element:<Reservations/>},
          { path: "reports", element:<Reports/>},
          { path: "settings", element:<TaxesAndFees/>}

        ]

      },

      {path:"/", element:<Home/>},
      {path:"/payment", element:<Payment/>},
      {path:"/", element:<Blogs/>},
      {path:"/book", element:<Book/>},
      {path:"/", element:<ContactUs/>},
      {path:"/", element:<Faq/>},
      {path:"/", element:<Reservations/>}
      // {path:"/", element:<Home/>}


  ])








  return (

    // <BrowserRouter>
    //   <Navbar />
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/book" element={<Book />} />
    //     <Route path="/payment" element={<Payment />} />
    //     <Route path="/reservation-complete" element={<ReservationComplete />} />
    //     <Route path="/faq" element={<Faq />} />
    //     <Route path="/blogs" element={<Blogs />} />
    //     <Route path="/contact-us" element={<ContactUs />} />
    //   </Routes>
    //   <Footer />
    // </BrowserRouter>

    <>
       <RouterProvider router={router}/>
    </>
  );
}

export default App;
