import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./components/home";
import Product from "./components/product";
import About from "./components/About";
import Contact from "./components/contact";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import ProtectedRoute from "./components/ProtectedRoute";
import Shipping from "./components/Shipping";
import Payment from "./components/Payment";
import PlaceOrder from "./components/PlaceOrder";
import AddToCart from "./components/addToCart";

// 🟢 Cart Context
import { CartProvider } from "./context/CartContext";

// 🟢 Cart + Checkout Pages
import CheckoutPage from "../src/components/Checkout"; // هغه page چې ما وړاندې جوړ کړی وو

function App() {
  return (
    <CartProvider>
      <Router>
        {/* Navbar همیشه ښکاره شي */}
        <Nav />

        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/products" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/placeorder" element={<PlaceOrder />} />

          {/* ✅ Cart + Checkout */}
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/cart" element={<AddToCart />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
