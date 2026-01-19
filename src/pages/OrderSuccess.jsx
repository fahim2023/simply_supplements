// src/pages/Success.jsx

import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export function OrderSuccess() {
  return (
    <main className="font-sans bg-secondary min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <CheckCircle className="w-16 h-16 text-green-500 mb-6" />
      <h1 className="font-heading text-3xl font-bold text-primary mb-4">
        Thank you for your order!
      </h1>
      <p className="text-gray-700 mb-8 max-w-xl text-center">
        Your payment has been processed successfully. A confirmation email will
        be sent shortly. We appreciate your trust in VitaEssence!
      </p>
      <Link
        to="/products"
        className="bg-primary hover:bg-teal-800 text-white px-6 py-3 rounded-md font-semibold shadow transition"
      >
        Continue Shopping
      </Link>
    </main>
  );
}

export default OrderSuccess;
