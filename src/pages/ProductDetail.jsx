import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { add, remove } from "../store/cartSlice";
import { useState } from "react";
import { items } from "../assets/products.js";

export function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);

  const product = items.find((item) => item["EAN number"] === id);

  if (!product) {
    return (
      <main className="font-sans bg-secondary min-h-screen max-w-5xl mx-auto pt-32 pb-12 px-4 text-center">
        <h1 className="font-heading text-3xl md:text-4xl text-primary mb-4">
          Product Not Found
        </h1>
        <p className="text-gray-700 mb-8">
          Oops! We couldn’t find the product you’re looking for.
        </p>
        <Link
          to="/products"
          className="inline-block bg-primary hover:bg-teal-800 text-white px-6 py-3 rounded-md font-semibold transition"
        >
          Back to Products
        </Link>
      </main>
    );
  }

  const images = [
    product["Product image front"],
    product["Product image back "]?.[" sides"],
  ].filter(Boolean);

  const prev = () =>
    setCurrentIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () =>
    setCurrentIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <main className="font-sans bg-secondary min-h-screen max-w-6xl mx-auto pt-44 pb-12 px-4">
      {/* ✅ Top Row: Image + Key Info */}
      <div className="flex flex-col md:flex-row md:items-start gap-10">
        {/* Image Slider */}
        <div className="relative w-full md:w-1/2 max-w-md mx-auto border border-gray-200 rounded-xl shadow overflow-hidden">
          <img
            src={images[currentIndex]}
            alt={product["Product Name"]}
            className="w-full object-contain"
          />
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-700/50 text-white p-2 rounded-full hover:bg-gray-800 transition"
              >
                &#8592;
              </button>
              <button
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-700/50 text-white p-2 rounded-full hover:bg-gray-800 transition"
              >
                &#8594;
              </button>
            </>
          )}
        </div>

        {/* Key Info */}
        <div className="flex-1 bg-white border border-gray-200 rounded-2xl shadow p-8">
          <h1 className="font-heading text-3xl md:text-4xl text-primary mb-4">
            {product["Product Name"]}
          </h1>

          <p className="text-lg text-gray-800 mb-2">
            <span className="font-semibold">Product Code:</span>{" "}
            {product["Product code"]}
          </p>
          <p className="text-lg text-gray-800 mb-2">
            <span className="font-semibold">Quantity:</span>{" "}
            {product["Quantity "]?.[" type"]}
          </p>
          <p className="text-lg text-gray-800 mb-2">
            <span className="font-semibold">Pot Weight:</span>{" "}
            {product["Pot weight (in grams)"]}g
          </p>
          <p className="text-lg text-gray-800 mb-2">
            <span className="font-semibold">Pot Type:</span>{" "}
            {product["Pot type"]}
          </p>
          <p className="text-lg text-gray-800 mb-2">
            <span className="font-semibold">Pot Dimensions:</span>{" "}
            {product["Pot dimensions"]}
          </p>

          <p className="text-2xl font-bold text-gray-900 my-4">
            £{product["RRP (£) inc VAT"].toFixed(2)}
          </p>

          <div className="flex gap-4">
            <button
              onClick={() => dispatch(add(product))}
              className="bg-primary hover:bg-teal-800 text-white px-6 py-3 rounded-md font-semibold transition"
            >
              Add to Cart
            </button>
            <button
              onClick={() => dispatch(remove(product))}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-semibold transition"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Extended Info wraps naturally BELOW */}
      <div className="mt-10 bg-white border border-gray-200 rounded-2xl shadow p-8">
        <h2 className="font-heading text-2xl text-primary mb-4">Description</h2>
        <p className="text-gray-700 mb-4 whitespace-pre-line">
          {
            product[
              "Basic product description (add to and adapt for unique content and better rankings)"
            ]
          }
        </p>

        <h2 className="font-heading text-2xl text-primary mb-4">Suitability</h2>
        <p className="text-gray-700 mb-4 whitespace-pre-line">
          {product["Suitability"]}
        </p>

        <h2 className="font-heading text-2xl text-primary mb-4">
          Usage Guidelines
        </h2>
        <p className="text-gray-700 mb-4 whitespace-pre-line">
          {product["Usage guidelines"]}
        </p>

        <h2 className="font-heading text-2xl text-primary mb-4">Ingredients</h2>
        <div className="bg-gray-100 p-4 rounded-lg overflow-x-auto">
          <pre className="text-gray-700 whitespace-pre-wrap">
            {product["Ingredients"]}
          </pre>
        </div>
      </div>
    </main>
  );
}
