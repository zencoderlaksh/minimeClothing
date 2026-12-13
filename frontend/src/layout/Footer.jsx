import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaWhatsapp,
  FaRegEnvelope,
} from "react-icons/fa";
import { logo } from "../assets/images";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#f6f5f2] md:bg-[#FEF9F3] border-t border-[#e6e1d8] md:border-gray-200">
      {/* ── MOBILE EDITORIAL FOOTER (matches reference layout) ── */}
      <div className="md:hidden px-5 pt-8 pb-10">
        {/* SHOP */}
        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1a1a1a] pb-2.5 border-b border-[#1a1a1a]/60">
            Shop
          </h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 pt-4 pb-8 text-[11px] tracking-[0.1em] uppercase text-[#333]">
            <Link to="/new" className="hover:text-black transition">New Arrivals</Link>
            <Link to="/best-sellers" className="hover:text-black transition">Best Sellers</Link>
            <Link to="/trending" className="hover:text-black transition">Trending</Link>
            <Link to="/collection" className="hover:text-black transition">Shop All</Link>
            <Link to="/collection/kurtis" className="hover:text-black transition">Kurtis</Link>
            <Link to="/collection/tops" className="hover:text-black transition">Tops</Link>
            <Link to="/collection/white-dresses" className="hover:text-black transition">Dresses</Link>
            <Link to="/collection/coord-sets" className="hover:text-black transition">Coord Sets</Link>
          </div>
        </div>

        {/* HELP */}
        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1a1a1a] pb-2.5 border-b border-[#1a1a1a]/60">
            Help
          </h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 pt-4 pb-8 text-[11px] tracking-[0.1em] uppercase text-[#333]">
            <Link to="/orders" className="hover:text-black transition">Orders &amp; Shipping</Link>
            <Link to="/account" className="hover:text-black transition">My Account</Link>
            <Link to="/wishlist" className="hover:text-black transition">My Wishlist</Link>
            <Link to="/cart" className="hover:text-black transition">Shopping Bag</Link>
            <Link to="/contact" className="hover:text-black transition">Contact Us</Link>
            <Link to="/search" className="hover:text-black transition">Search</Link>
          </div>
        </div>

        {/* ABOUT */}
        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1a1a1a] pb-2.5 border-b border-[#1a1a1a]/60">
            About
          </h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 pt-4 pb-8 text-[11px] tracking-[0.1em] uppercase text-[#333]">
            <Link to="/about" className="hover:text-black transition">Our Story</Link>
            <Link to="/reviews" className="hover:text-black transition">Reviews</Link>
            <Link to="/privacy-policy" className="hover:text-black transition">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-black transition">Terms &amp; Conditions</Link>
          </div>
        </div>

        {/* FOLLOW US */}
        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1a1a1a] pb-2.5 border-b border-[#1a1a1a]/60">
            Follow Us
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-x-9 gap-y-5 py-7 text-[#666] text-[18px]">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-black transition">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-black transition">
              <FaFacebookF />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="hover:text-black transition">
              <FaPinterestP />
            </a>
            <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-black transition">
              <FaWhatsapp />
            </a>
            <a href="mailto:clothingminime4@gmail.com" aria-label="Email" className="hover:text-black transition">
              <FaRegEnvelope />
            </a>
          </div>
        </div>

        {/* JOIN US */}
        <div>
          <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1a1a1a] pb-2.5 border-b border-[#1a1a1a]/60">
            Join Us
          </h3>
          <form onSubmit={handleJoin} className="pt-4 pb-6 flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (joined) setJoined(false);
              }}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="flex-1 min-w-0 bg-white border border-[#d6d1c8] px-3.5 py-2.5 text-[12px] text-[#1a1a1a] placeholder:text-[#8a8278] outline-none focus:border-[#1a1a1a]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#1a1a1a] text-white text-[11px] tracking-[0.14em] uppercase cursor-pointer shrink-0"
            >
              Join
            </button>
          </form>
          {joined && (
            <p className="text-[11px] text-[#555] pb-4">
              Thank you for joining MiniMe updates.
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-[#e0dbd2] text-center space-y-1.5">
          <p className="text-[11px] text-[#666] tracking-wide">
            Jaipur, Rajasthan · clothingminime4@gmail.com
          </p>
          <p className="text-[11px] text-[#888]">
            © {new Date().getFullYear()} MiniMe Clothing. All rights reserved.
          </p>
        </div>
      </div>

      {/* ── DESKTOP FOOTER ── */}
      <div className="hidden md:block max-w-7xl mx-auto px-6 lg:px-12 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <img
              src={logo}
              alt="MINIME"
              className="h-32"
            />

            <p className="text-gray-600 leading-relaxed">
              Discover timeless fashion designed for everyday elegance
              and comfort.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-600">
              <li>
                <Link to="/" className="hover:text-black transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-black transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/collection" className="hover:text-black transition">
                  Collection
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-black transition">
                  Contact
                </Link>
              </li>

              <li>
                <Link to="/reviews" className="hover:text-black transition">
                  Reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-gray-600">
              <li>
                <Link to="/collection" className="hover:text-black transition">
                  Collection
                </Link>
              </li>

              <li>
                <Link to="/collection/tops" className="hover:text-black transition">
                  Tops
                </Link>
              </li>

              <li>
                <Link to="/collection/white-dresses" className="hover:text-black transition">
                  White Dresses
                </Link>
              </li>

              <li>
                <Link to="/collection/sequin-dresses" className="hover:text-black transition">
                  Sequin Dresses
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Contact
            </h3>

            <div className="space-y-3 text-gray-600">
              <p>Jaipur, Rajasthan</p>
              <p>+91 XXXXX XXXXX</p>
              <p>clothingminime4@gmail.com</p>
            </div>

            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                <FaPinterestP />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} MiniMe Clothing. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms & Conditions</Link>
          </div>

        </div>

      </div>
    </footer>
  );
}