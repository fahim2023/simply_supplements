import { Link } from "react-router-dom";
import Logo from "/assets/vita.png";

export function Footer() {
  return (
    <footer className="bg-primary text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 py-5 grid gap-6 md:grid-cols-3 ">
        {/* Logo & tagline */}
        <div>
          <Link to="/" className="flex items-center mb-4">
            <img src={Logo} alt="VitaEssence Logo" className="w-36" />
          </Link>
          <p className="text-sm leading-relaxed">
            VitaEssence — Your trusted source for premium supplements delivered
            with care and quality.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-heading text-lg font-semibold mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:underline">
                Products
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:underline">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Social media */}
        <div>
          <h3 className="font-heading text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-accent" aria-label="Facebook">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M22 12a10 10 0 10-11.5 9.9v-7H8v-3h2.5V9.5c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12H17l-.5 3h-2.5v7A10 10 0 0022 12z" />
              </svg>
            </a>
            <a href="#" className="hover:text-accent" aria-label="Twitter">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.27 4.27 0 001.88-2.35 8.59 8.59 0 01-2.72 1.04 4.26 4.26 0 00-7.32 3.89 12.1 12.1 0 01-8.8-4.46 4.25 4.25 0 001.32 5.68 4.25 4.25 0 01-1.93-.54v.05a4.27 4.27 0 003.42 4.18 4.31 4.31 0 01-1.92.07 4.27 4.27 0 003.98 2.97A8.55 8.55 0 012 19.54a12.09 12.09 0 006.56 1.92c7.87 0 12.17-6.52 12.17-12.17 0-.19-.01-.39-.02-.58A8.7 8.7 0 0022.46 6z" />
              </svg>
            </a>
            <a href="#" className="hover:text-accent" aria-label="Instagram">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-.5a1 1 0 110 2 1 1 0 010-2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/30 text-center text-sm py-4">
        &copy; {new Date().getFullYear()} VitaEssence. All rights reserved.
      </div>
    </footer>
  );
}
