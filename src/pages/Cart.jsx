import { CartCard } from "../Components/CartCard.jsx";
import { useSelector } from "react-redux";
import { ShoppingCart } from "lucide-react"; // optional icon
import { loadStripe } from "@stripe/stripe-js";
const stripePromise = loadStripe(
  "pk_test_51RaNMw2MY0KaCQMzRrW5nWQQmb6Y1xyNG1q1t7Aan1s8y7kFxtMvmcUOCjz4MXwaw4Mzj4xIRSWxjREnmPM870uL00D5R92rjf"
); // ✅ Your publishable key
async function handleClick() {
  const stripe = await stripePromise;

  stripe
    .redirectToCheckout({
      lineItems: [
        {
          price: "price_1RaNon2MY0KaCQMzxghyDyOk", // ✅ real Price ID
          quantity: 1,
        },
      ],
      mode: "payment",
      successUrl: "http://localhost:5173/success",
      cancelUrl: "http://localhost:5173/cart",
    })
    .then((result) => {
      if (result.error) console.log(result.error);
    })
    .catch((err) => {
      console.error(err);
    });
}

export function Cart() {
  const cartList = useSelector((state) => state.cartState.cartList);
  const total = useSelector((state) => state.cartState.total);

  const isEmpty = cartList.length === 0;

  return (
    <main className="font-sans bg-secondary min-h-screen max-w-5xl mx-auto px-4 pb-12 pt-40">
      {/* Header */}
      <div className="mb-10 flex items-center gap-4">
        <ShoppingCart className="w-8 h-8 text-primary" />
        <div>
          <h1 className="font-heading text-3xl font-medium text-primary mb-1">
            Your Shopping Cart
          </h1>
          <p className="text-gray-600 text-base">
            Secure your wellness essentials in just a few clicks.
          </p>
        </div>
      </div>

      {/* Cart content */}
      {isEmpty ? (
        <div className="bg-white p-6 rounded-xl text-center shadow">
          <p className="text-lg text-gray-600 mb-2">
            Your cart is currently empty.
          </p>
          <p className="text-sm text-gray-500">
            Explore our products and start adding items!
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-6">
            {cartList.map((product) => (
              <CartCard product={product} key={product["EAN number"]} />
            ))}
          </div>

          {/* Cart total summary */}
          <div className="mt-10 bg-white rounded-xl p-6 shadow flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h2 className="font-heading text-xl font-semibold text-gray-800">
                Total:
              </h2>
              <p className="text-2xl font-bold text-primary mt-1">
                £{total.toFixed(2)}
              </p>
            </div>
            <button
              className="bg-primary hover:bg-teal-800 text-white px-6 py-3 rounded-md font-semibold shadow-md transition"
              onClick={handleClick}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </main>
  );
}
