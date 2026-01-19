import { useDispatch } from "react-redux";
import { remove, increment, decrement } from "../store/cartSlice";

export function CartCard({ product }) {
  const dispatch = useDispatch();
  const lineTotal = (product["RRP (£) inc VAT"] * product.quantity).toFixed(2);

  return (
    <article className="font-sans">
      <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4 p-4 m-4 border border-gray-200 rounded-xl shadow bg-white hover:shadow-md transition">
        {/* Image smaller */}
        <div>
          <img
            src={product["Product image front"]}
            alt={product["Product Name"]}
            className="w-20 h-auto rounded-md object-contain border border-gray-100"
          />
        </div>

        {/* Name */}
        <div className="flex-1 min-w-[120px]">
          <p className="font-heading font-semibold text-base md:text-lg text-primary">
            {product["Product Name"]}
          </p>
        </div>

        {/* Centered counter */}
        <div className="flex items-center justify-center gap-2 flex-1">
          <button
            onClick={() => dispatch(decrement(product))}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded font-semibold text-gray-700 transition"
          >
            -
          </button>
          <span className="px-3 font-semibold text-gray-800">
            {product.quantity}
          </span>
          <button
            onClick={() => dispatch(increment(product))}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded font-semibold text-gray-700 transition"
          >
            +
          </button>
        </div>

        {/* Line Total */}
        <div className="flex-1 text-center">
          <p className="font-bold text-base md:text-lg text-primary">
            £{lineTotal}
          </p>
        </div>

        {/* Remove Button */}
        <div>
          <button
            onClick={() => dispatch(remove(product))}
            className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm rounded font-semibold transition"
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
