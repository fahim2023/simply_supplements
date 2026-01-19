import Logo from "/assets/vita.png";
import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShoppingCart } from "lucide-react"; // optional icon

export function Header() {
  const cartList = useSelector((state) => state.cartState.cartList);

  // Brand-consistent nav link classes
  const activeClass =
    "block py-1.5 px-2 text-primary font-heading font-semibold md:p-0 md:border-b-2 md:border-primary";
  const notActiveClass =
    "block py-1.5 px-2 text-gray-700 hover:text-primary hover:bg-gray-100 rounded md:hover:bg-transparent md:p-0 transition";

  return (
    <header>
      <nav className="bg-white fixed w-full z-20 top-0 start-0 border-b border-gray-200 shadow-sm font-sans">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto px-4 py-0">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={Logo} alt="VitaEssence Logo" className="w-36" />
            <span className="sr-only">VitaEssence</span>
          </Link>
          {/* Cart Button */}
          {/* <div className="flex items-center gap-3 md:gap-0">
            <Link
              to="/cart"
              className="text-white bg-primary hover:bg-teal-800 focus:ring-2 focus:outline-none focus:ring-primary/50 font-semibold rounded-md text-sm px-3 py-1.5 transition"
            >
              Cart: {cartList.length}
            </Link>

            {/* Mobile toggle placeholder */}
          {/* <button
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex items-center justify-center w-9 h-9 p-2 text-gray-600 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button> */}
          {/* </div> */}
          {/* Nav Links */}
          <div
            className="items-center justify-between hidden w-full md:flex md:w-auto"
            id="navbar-sticky"
          >
            <ul className="flex flex-col md:flex-row gap-2 md:gap-6 mt-3 md:mt-0 font-medium bg-gray-50 md:bg-transparent p-3 md:p-0 rounded md:border-0 border border-gray-100">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    isActive ? activeClass : notActiveClass
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/products"
                  end
                  className={({ isActive }) =>
                    isActive ? activeClass : notActiveClass
                  }
                >
                  Products
                </NavLink>
              </li>

              <li className="relative">
                <NavLink
                  to="/cart"
                  className={({ isActive }) =>
                    isActive ? activeClass : notActiveClass
                  }
                >
                  <ShoppingCart className="w-9 h-9 text-primary border-2 rounded-full p-1" />
                  {cartList.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                      {cartList.length}
                    </span>
                  )}
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
