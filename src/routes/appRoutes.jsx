import { Routes, Route, Navigate } from "react-router-dom";

import ProductList from "../pages/productList.jsx";
import ProductDetails from "../pages/productDetails.jsx";
import Login from "../pages/login.jsx";
import Signup from "../pages/signUp.jsx";
import Cart from "../pages/cart.jsx";
import Profile from "../pages/profile.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ProductList />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/cart" element={<Cart />} />
      <Route
        path="/profile"
        element={
          localStorage.getItem("user") ? <Profile /> : <Navigate to="/login" />
        }
      />
    </Routes>
  );
}

export default AppRoutes;