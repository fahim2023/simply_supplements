import { Routes, Route } from "react-router-dom";
import {
  ProductPage,
  Cart,
  Home,
  ProductDetail,
  OrderSuccess,
} from "../pages/index.jsx";

export function AllRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/success" element={<OrderSuccess />} />
    </Routes>
  );
}
