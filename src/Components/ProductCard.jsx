import { Link } from "react-router-dom"; // ✅ fix: react-router-dom instead of react-router
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { add, remove } from "../store/cartSlice";

export function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartList = useSelector((state) => state.cartState.cartList);
  const [isItemInList, setItemInList] = useState(false);

  useEffect(() => {
    const isProductInCart = cartList.find(
      (cartItem) => cartItem["EAN number"] === product["EAN number"]
    );
    setItemInList(!!isProductInCart);
  }, [cartList, product]);

  return (
    <div
      key={product["EAN number"]}
      className="
        flex flex-col 
        max-w-sm mx-5 my-7 p-5 
        border border-gray-200 
        rounded-2xl 
        shadow-lg 
        hover:shadow-xl 
        transition 
        bg-white 
        font-sans
      "
    >
      {/* Product Name */}
      <h3 className="font-heading text-xl font-semibold text-primary text-center mb-3">
        <Link to={`/products/${product["EAN number"]}`}>
          {product["Product Name"]}
        </Link>
      </h3>

      {/* Image */}
      <div className="flex justify-center mb-4">
        <img
          className="w-48 h-48 object-contain rounded-lg border border-gray-100"
          src={product["Product image front"]}
          alt={product["Product Name"]}
        />
      </div>

      {/* Description */}
      <p className="text-gray-700 mb-4">
        {`${product[
          "Basic product description (add to and adapt for unique content and better rankings)"
        ].slice(0, 120)}... `}
        <Link
          className="text-primary font-medium hover:underline"
          to={`/products/${product["EAN number"]}`}
        >
          Read More
        </Link>
      </p>

      {/* Price & Button */}
      <div className="flex justify-between items-center mt-auto">
        <p className="text-lg font-bold text-gray-900">
          £{product["RRP (£) inc VAT"].toFixed(2)}
        </p>
        {isItemInList ? (
          <button
            type="button"
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition"
            onClick={() => dispatch(remove(product))}
          >
            Remove
          </button>
        ) : (
          <button
            type="button"
            className="bg-primary hover:bg-teal-800 text-white px-4 py-2 rounded-md text-sm font-semibold transition"
            onClick={() => dispatch(add(product))}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
