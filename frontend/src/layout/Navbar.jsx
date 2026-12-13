import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  HiBars3,
  HiXMark,
  HiMagnifyingGlass,
  HiOutlineUser,
  HiOutlineHeart,
  HiOutlinePhone,
  HiOutlineChatBubbleLeftRight,
  HiOutlineEnvelope
} from "react-icons/hi2";
import { BsHandbag, BsWhatsapp } from "react-icons/bs";
import { logo } from "../assets/images";
import { useWishlistStore } from "../stores/useWishlistStore";
import { useCartStore } from "../stores/useCartStore";

const categorySlug = (name) =>
  name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeroPage, setIsHeroPage] = useState(false);

  const { cart } = useCartStore();
  const { wishlist } = useWishlistStore();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const close = () => setMenuOpen(false);

  // Switch to solid past 60 px of scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run once on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Watch for the data-hero attribute that ProductGallery sets on <body>
  useEffect(() => {
    const sync = () => setIsHeroPage(document.body.hasAttribute("data-hero"));
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ["data-hero"] });
    sync(); // run once on mount
    return () => mo.disconnect();
  }, []);

  // Lock body scroll on mobile when menu or contact drawer is open
  useEffect(() => {
    if (menuOpen || contactOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, contactOpen]);

  // Transparent ONLY when: hero page + at top + no overlay open
  const transparent = isHeroPage && !isScrolled && !menuOpen && !contactOpen;

  return (
    <>
      {/* ── NAVBAR ── */}
      <nav
        className={`sticky top-0 z-[100] w-full transition-colors duration-150 ease-in-out ${
          transparent
            ? "bg-transparent border-transparent"
            : "bg-white/95 lg:bg-[#FEF9F3]/95 backdrop-blur-lg border-b border-[#ece8e1] lg:border-[#E8DFD2]/50"
        }`}
      >
        <div className="max-w-[1800px] mx-auto h-[60px] md:h-[72px] lg:h-[90px] px-4 md:px-8 lg:px-12 flex items-center justify-between relative">

          {/* LEFT – Contact Us */}
          <div
            className={`hidden lg:flex items-center gap-3 text-[17px] font-medium transition-colors duration-150 ${
              transparent ? "text-white" : "text-black"
            }`}
          >
            <span
              onClick={() => setContactOpen(true)}
              className="text-xl cursor-pointer"
            >
              +
            </span>
            <button
              onClick={() => setContactOpen(true)}
              className="cursor-pointer hover:opacity-70 transition"
            >
              Contact Us
            </button>
          </div>

          {/* CENTER – Logo (desktop) */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2">
            <Link to="/">
              <img
                src={logo}
                alt="MiniMe"
                className={`h-32 object-contain cursor-pointer transition-opacity duration-150 ${
                  transparent ? "brightness-0 invert" : ""
                }`}
              />
            </Link>
          </div>

          {/* LEFT – Logo (mobile) */}
          <div className="lg:hidden flex items-center">
            <Link to="/" onClick={close} className="-ml-1.5 flex items-center">
              <img
                src={logo}
                alt="MiniMe"
                className={`h-[56px] md:h-[68px] w-auto object-contain cursor-pointer transition-opacity duration-150 ${
                  transparent ? "brightness-0 invert" : ""
                }`}
              />
            </Link>
          </div>

          {/* RIGHT – Icons */}
          <div
            className={`ml-auto flex items-center gap-4 sm:gap-5 lg:gap-7 transition-colors duration-150 ${
              transparent ? "text-white" : "text-[#1a1a1a]"
            }`}
          >
            {/* WISHLIST */}
            <Link to="/wishlist" aria-label="Wishlist">
              <div className="relative group cursor-pointer p-0.5">
                <HiOutlineHeart className="text-[20px] lg:text-[25px]" />
                {wishlistCount > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-1.5 lg:-top-2 lg:-right-2 min-w-[15px] h-[15px] lg:min-w-[18px] lg:h-[18px] px-[3px] text-[9px] lg:text-[10px] font-medium rounded-full flex items-center justify-center leading-none pointer-events-none transition-colors duration-500 ${
                      transparent ? "bg-white text-black" : "bg-black text-white"
                    }`}
                  >
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
                <span className="hidden lg:block absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
                  Wishlist
                </span>
              </div>
            </Link>

            {/* CART */}
            <Link to="/cart" aria-label="Shopping Bag">
              <div className="relative group cursor-pointer p-0.5">
                <BsHandbag className="text-[18px] lg:text-[24px]" />
                {cartCount > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-1.5 lg:-top-2 lg:-right-2 min-w-[15px] h-[15px] lg:min-w-[18px] lg:h-[18px] px-[3px] text-[9px] lg:text-[10px] font-medium rounded-full flex items-center justify-center leading-none pointer-events-none transition-colors duration-500 ${
                      transparent ? "bg-white text-black" : "bg-black text-white"
                    }`}
                  >
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
                <span className="hidden lg:block absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
                  Cart
                </span>
              </div>
            </Link>

            {/* ACCOUNT */}
            <Link to="/account" aria-label="Account">
              <div className="relative group cursor-pointer p-0.5">
                <HiOutlineUser className="text-[20px] lg:text-[25px]" />
                <span className="hidden lg:block absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
                  Account
                </span>
              </div>
            </Link>

            {/* SEARCH */}
            <Link to="/search" aria-label="Search">
              <div className="relative group cursor-pointer p-0.5">
                <HiMagnifyingGlass className="text-[20px] lg:text-[28px]" />
                <span className="hidden lg:block absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
                  Search
                </span>
              </div>
            </Link>

            {/* MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex items-center gap-3 cursor-pointer p-0.5"
            >
              {menuOpen ? (
                <HiXMark className="text-[23px] lg:text-[30px]" />
              ) : (
                <HiBars3 className="text-[23px] lg:text-[30px]" />
              )}
              <span className="hidden lg:block text-[18px] font-medium tracking-wide">
                MENU
              </span>
            </button>
          </div>
        </div>

        {/* ── MEGA MENU (always opaque – never transparent) ── */}
        <div
          className={`
            absolute left-0 top-full w-full
            bg-white lg:bg-[#FEF9F3] border-t border-[#ece8e1] lg:border-[#E8DFD2]
            shadow-[0_20px_40px_rgba(0,0,0,0.06)]
            transition-all duration-300 ease-out z-[90]
            overflow-y-auto
            ${menuOpen ? "min-h-[calc(100dvh-60px)] lg:min-h-0 max-h-[calc(100dvh-60px)] lg:max-h-[85vh] opacity-100 py-6 sm:py-8" : "max-h-0 opacity-0 py-0 pointer-events-none"}
          `}
        >
          <div className="max-w-6xl mx-auto px-5 md:px-10 pb-6 lg:pb-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7 sm:gap-y-10">

              {/* SHOP */}
              <div className="border-b border-[#ece8e1] pb-5 sm:border-none sm:pb-0">
                <h3 className="font-semibold text-[11px] lg:text-sm tracking-[2px] uppercase mb-4 lg:mb-5 text-[#1a1a1a]">Shop</h3>
                <div className="grid grid-cols-2 sm:flex sm:flex-col gap-3 text-[14px] lg:text-[15px]">
                  <Link to="/" onClick={close} className="hover:opacity-60 transition">Home</Link>
                  <Link to="/collection" onClick={close} className="hover:opacity-60 transition">Shop All</Link>
                  <Link
                    to="/best-sellers"
                    onClick={close}
                    className="hover:opacity-60 transition flex items-center gap-2"
                  >
                    Best Sellers
                    <span className="text-[9px] lg:text-[10px] bg-[#C9A66B] text-white px-1.5 py-0.5 rounded-full uppercase tracking-wide">Hot</span>
                  </Link>
                  <Link
                    to="/new"
                    onClick={close}
                    className="hover:opacity-60 transition flex items-center gap-2"
                  >
                    New Arrivals
                    <span className="text-[9px] lg:text-[10px] bg-[#1A1A2E] text-white px-1.5 py-0.5 rounded-full uppercase tracking-wide">New</span>
                  </Link>
                  <Link
                    to="/trending"
                    onClick={close}
                    className="hover:opacity-60 transition flex items-center gap-2"
                  >
                    Trending
                    <span className="text-[9px] lg:text-[10px] bg-rose-600 text-white px-1.5 py-0.5 rounded-full uppercase tracking-wide">🔥</span>
                  </Link>
                </div>
              </div>

              {/* INDIAN WEAR */}
              <div className="border-b border-[#ece8e1] pb-5 sm:border-none sm:pb-0">
                <h3 className="font-semibold text-[11px] lg:text-sm tracking-[2px] uppercase mb-4 lg:mb-5 text-[#1a1a1a]">Indian Wear</h3>
                <div className="grid grid-cols-2 sm:flex sm:flex-col gap-3 text-[14px] lg:text-[15px]">
                  <Link to={`/collection/${categorySlug("Kurtis")}`} onClick={close} className="hover:opacity-60 transition">Kurtis</Link>
                  <Link to={`/collection/${categorySlug("Palazzos")}`} onClick={close} className="hover:opacity-60 transition">Palazzos</Link>
                  <Link to={`/collection/${categorySlug("Indian Fusion")}`} onClick={close} className="hover:opacity-60 transition">Indian Fusion</Link>
                  <Link to={`/collection/${categorySlug("Coord Sets")}`} onClick={close} className="hover:opacity-60 transition">Coord Sets</Link>
                </div>
              </div>

              {/* WESTERN WEAR */}
              <div className="border-b border-[#ece8e1] pb-5 sm:border-none sm:pb-0">
                <h3 className="font-semibold text-[11px] lg:text-sm tracking-[2px] uppercase mb-4 lg:mb-5 text-[#1a1a1a]">Western Wear</h3>
                <div className="grid grid-cols-2 sm:flex sm:flex-col gap-3 text-[14px] lg:text-[15px]">
                  <Link to={`/collection/${categorySlug("Tops")}`} onClick={close} className="hover:opacity-60 transition">Tops</Link>
                  <Link to={`/collection/${categorySlug("White Dresses")}`} onClick={close} className="hover:opacity-60 transition">White Dresses</Link>
                  <Link to={`/collection/${categorySlug("Sequin Dresses")}`} onClick={close} className="hover:opacity-60 transition">Sequin Dresses</Link>
                  <Link to={`/collection/${categorySlug("Long Sleeve Dresses")}`} onClick={close} className="hover:opacity-60 transition">Long Sleeve Dresses</Link>
                  <Link to={`/collection/${categorySlug("Jumpsuits")}`} onClick={close} className="hover:opacity-60 transition">Jumpsuits</Link>
                  <Link to={`/collection/${categorySlug("Loungewear")}`} onClick={close} className="hover:opacity-60 transition">Loungewear</Link>
                </div>
              </div>

              {/* CUSTOMER CARE */}
              <div>
                <h3 className="font-semibold text-[11px] lg:text-sm tracking-[2px] uppercase mb-4 lg:mb-5 text-[#1a1a1a]">Customer Care</h3>
                <div className="grid grid-cols-2 sm:flex sm:flex-col gap-3 text-[14px] lg:text-[15px]">
                  <Link to="/account" onClick={close} className="hover:opacity-60 transition">My Account</Link>
                  <Link to="/wishlist" onClick={close} className="hover:opacity-60 transition">My Wishlist</Link>
                  <Link to="/orders" onClick={close} className="hover:opacity-60 transition">My Orders</Link>
                  <Link to="/cart" onClick={close} className="hover:opacity-60 transition">My Cart</Link>
                  <Link to="/about" onClick={close} className="hover:opacity-60 transition">About MiniMe</Link>
                  <Link to="/reviews" onClick={close} className="hover:opacity-60 transition">Reviews</Link>
                  <Link to="/privacy-policy" onClick={close} className="hover:opacity-60 transition">Privacy Policy</Link>
                  <Link to="/terms-and-conditions" onClick={close} className="hover:opacity-60 transition">Terms & Conditions</Link>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      setContactOpen(true);
                    }}
                    className="lg:hidden text-left underline underline-offset-4 cursor-pointer hover:opacity-60 transition"
                  >
                    + Contact Concierge
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </nav>

      {/* ── CONTACT OVERLAY ── */}
      <div
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          contactOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setContactOpen(false)}
      />

      {/* ── CONTACT SIDEBAR ── */}
      <div
        className={`
          fixed top-0 right-0 h-screen
          w-full sm:w-[480px]
          bg-[#FEF9F3] z-[100] shadow-2xl
          transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
          ${contactOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex justify-between items-center px-8 sm:px-10 py-6 sm:py-8 border-b border-black/5">
          <h2 className="text-xl sm:text-2xl font-medium tracking-wider font-serif-display uppercase">Contact Us</h2>
          <button onClick={() => setContactOpen(false)} className="cursor-pointer hover:rotate-90 transition-transform duration-500">
            <HiXMark className="text-3xl text-black/60 hover:text-black transition-colors" />
          </button>
        </div>

        <div className="px-6 sm:px-10 py-8 flex flex-col gap-5 overflow-y-auto h-full pb-32">
          
          <a href="tel:+911234567890" className="group flex items-start gap-5 p-5 rounded-2xl bg-white shadow-sm border border-black/5 hover:border-black/20 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="bg-black/5 p-3.5 rounded-full group-hover:bg-black group-hover:text-white transition-colors duration-300">
               <HiOutlinePhone className="text-2xl" />
            </div>
            <div>
              <span className="text-lg font-semibold block group-hover:text-gold-deep transition-colors">Call Us</span>
              <span className="text-black/70 text-sm mt-1 block tracking-wide">+91 1234567890</span>
              <p className="mt-1 text-xs text-black/50 uppercase tracking-widest">Mon to Sun, 10am - 7pm</p>
            </div>
          </a>

          <a href="https://wa.me/911234567890" target="_blank" rel="noreferrer" className="group flex items-start gap-5 p-5 rounded-2xl bg-white shadow-sm border border-black/5 hover:border-[#25D366]/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="bg-[#25D366]/10 text-[#25D366] p-3.5 rounded-full group-hover:bg-[#25D366] group-hover:text-white transition-colors duration-300">
               <BsWhatsapp className="text-2xl" />
            </div>
            <div>
              <span className="text-lg font-semibold block group-hover:text-[#25D366] transition-colors">WhatsApp</span>
              <span className="text-black/70 text-sm mt-1 block tracking-wide">+91 1234567890</span>
              <p className="mt-1 text-xs text-black/50 uppercase tracking-widest">Instant Replies</p>
            </div>
          </a>

          <div className="group flex items-start gap-5 p-5 rounded-2xl bg-white shadow-sm border border-black/5 hover:border-black/20 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer">
            <div className="bg-black/5 p-3.5 rounded-full group-hover:bg-black group-hover:text-white transition-colors duration-300">
               <HiOutlineChatBubbleLeftRight className="text-2xl" />
            </div>
            <div>
              <span className="text-lg font-semibold block group-hover:text-gold-deep transition-colors">Live Chat</span>
              <p className="mt-1 text-sm text-black/70">Chat with our styling support team directly.</p>
              <p className="mt-1 text-xs text-black/50 uppercase tracking-widest">Mon to Sun, 10am - 7pm</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-black/5">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-black/50 mb-5">Further Assistance</h3>
            <Link
              to="/contact"
              onClick={() => setContactOpen(false)}
              className="group flex items-center justify-between p-5 rounded-2xl bg-black text-white hover:bg-gold-deep hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <HiOutlineEnvelope className="text-2xl opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="text-base font-medium tracking-wide">Leave us a message</span>
              </div>
              <span className="text-2xl font-light opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">&rarr;</span>
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}