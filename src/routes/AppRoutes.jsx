import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Cart from "../pages/Cart";
import ProductDetails from "../pages/ProductDetails";
import Checkout from "../pages/Checkout";
import Login from "../pages/Login";
import Orders from "../pages/Orders";
import Signup from "../pages/Signup";
import MyOrders from "../pages/MyOrder";
import AdminPanel from "../pages/AdminPanel";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/checkout" element={<Checkout />} />
    <Route path="/login" element={<Login />} />
    <Route path="/orders" element={<Orders />} />
    <Route path="/signup" element={<Signup />} />
<Route path="/my-orders" element={<MyOrders />} />
<Route path="/admin" element={<AdminPanel />} />
<Route path="/admin" element={<AdminPanel />} />


    </Routes>
    
  );
}
