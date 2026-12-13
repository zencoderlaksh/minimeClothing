import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { useWishlistStore } from "../stores/useWishlistStore";
import { optimizeImageUrl } from "../utils/imageOptimizer";

const badgeConfig = {
  New: { label: "New", bg: "bg-[#1A1A2E]", text: "text-white" },
  Bestseller: { label: "Bestseller", bg: "bg-[#C9A66B]", text: "text-white" },
  Trending: { label: "Trending", bg: "bg-[#e11d48]", text: "text-white" },
};

const SIZES = ["XS", "S", "M", "L", "XL"];

const Card = ({ product }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlistStore();
  const productId = product._id || product.id;
  const wishlisted = isWishlisted(productId);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    wishlisted ? removeFromWishlist(productId) : addToWishlist(product);
  };

  // Navigate to product page with the chosen size pre-selected
  const handleSizeClick = (e, size) => {
    e.preventDefault();
    e.stopPropagation();
    const catPath = (product.subCategory || product.category || "all").toLowerCase().replace(/\s+/g, '-');
    navigate(`/products/${catPath}/${productId}`, { state: { preSelectedSize: size } });
  };

  // Dynamic fields mapper
  const productName = product.name || product.title;
  const currentPrice = product.price || product.discountPrice;
  const oldPrice = product.originalPrice || (product.discountPrice ? product.price : null);
  const rawMainImage = product.images?.[0] || product.mainImage;
  const rawHoverImage = product.images?.[1] || product.images?.[0] || rawMainImage;
  const mainImage = optimizeImageUrl(rawMainImage, 520);
  const hoverImage = optimizeImageUrl(rawHoverImage, 520);
  
  // Badge logic
  let activeBadge = product.badge ? badgeConfig[product.badge] : null;
  if (!activeBadge) {
    if (product.isTrending) activeBadge = badgeConfig.Trending;
    else if (product.isBestSeller) activeBadge = badgeConfig.Bestseller;
    else if (product.createdAt) {
       const thirtyDaysAgo = new Date();
       thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
       if (new Date(product.createdAt) > thirtyDaysAgo) {
         activeBadge = badgeConfig.New;
       }
    }
  }

  const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : SIZES;
  const catPath = (product.subCategory || product.category || "all").toLowerCase().replace(/\s+/g, '-');
  const allImages = product.images?.length ? product.images : (mainImage ? [mainImage] : []);
  const mobileSubLabel = product.stock === 0
    ? "Out of stock"
    : (product.subCategory || product.category || "");

  return (
    <Link
      to={`/products/${catPath}/${productId}`}
      onMouseEnter={() => setHovered(true)}
      className="group block bg-white md:bg-transparent"
    >
      <div className="relative overflow-hidden bg-[#f7f7f7] md:bg-[#f7f3ee] cursor-pointer rounded-none md:rounded-[20px] aspect-[3/4]">
        {/* WISHLIST */}
        <button
          onClick={handleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="
            absolute top-2 right-2 md:top-3 md:right-3 z-30
            h-7 w-7 md:h-9 md:w-9 rounded-full
            bg-white/85 md:bg-white/90 backdrop-blur-sm md:backdrop-blur-md
            flex items-center justify-center
            shadow-sm md:shadow-md transition-all duration-300
            md:hover:scale-110 cursor-pointer
          "
        >
          <Heart
            size={14}
            fill={wishlisted ? "#ef4444" : "transparent"}
            stroke={wishlisted ? "#ef4444" : "#1a1a1a"}
          />
        </button>

        {/* Main Image */}
        <img
          src={mainImage}
          alt={productName}
          loading="lazy"
          decoding="async"
          className={`
            absolute inset-0 w-full h-full object-cover rounded-none md:rounded-[20px]
            transition-all duration-700 ease-out
            ${hoverImage && hoverImage !== mainImage ? "md:group-hover:scale-110 md:group-hover:opacity-0" : "md:group-hover:scale-110"}
          `}
        />

        {/* Hover Image (Desktop — mounted on hover so mobile never downloads 2x images) */}
        {hovered && hoverImage && hoverImage !== mainImage && (
          <img
            src={hoverImage}
            alt={productName}
            decoding="async"
            className="
              hidden md:block
              absolute inset-0 w-full h-full object-cover rounded-[20px]
              opacity-0 scale-[1.08]
              transition-all duration-700 ease-out
              group-hover:opacity-100 group-hover:scale-100
            "
          />
        )}

        {/* Overlay (Desktop) */}
        <div
          className="
          hidden md:block
          absolute inset-0 rounded-[20px]
          bg-gradient-to-t from-black/60 via-black/15 to-transparent
          opacity-0 transition-all duration-500
          group-hover:opacity-100
        "
        />

        {/* SIZE TRAY — Desktop hover quick-select */}
        <div
          className="
          hidden md:block
          absolute bottom-0 left-0 right-0 z-20 p-4
          translate-y-4 opacity-0 transition-all duration-500
          group-hover:translate-y-0 group-hover:opacity-100
        "
        >
          <p className="text-[9px] uppercase tracking-[0.2em] text-white/70 mb-2">
            Select Size
          </p>
          <div className="flex gap-1.5 flex-wrap">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={(e) => handleSizeClick(e, size)}
                className="
                  h-7 w-8 rounded-lg text-[11px] font-medium text-white
                  bg-white/15 border border-white/40 cursor-pointer
                  hover:bg-white hover:text-black hover:border-white
                  backdrop-blur-sm transition-all duration-200
                "
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* ARROW BUTTON (Desktop) */}
        <button
          className="
          hidden md:flex
          absolute bottom-3.5 right-3.5 z-20
          h-8 w-8 rounded-full bg-white
          items-center justify-center text-[#1a1a1a] text-sm font-medium
          opacity-0 scale-75 transition-all duration-300
          group-hover:opacity-100 group-hover:scale-100
        "
        >
          →
        </button>

        {/* DYNAMIC BADGE */}
        {activeBadge && (
          <>
            {/* Mobile subtle editorial label */}
            <span className="md:hidden absolute top-2 left-2 z-20 bg-white/85 backdrop-blur-sm px-2 py-0.5 text-[9.5px] tracking-[0.04em] text-[#1a1a1a] font-normal">
              {activeBadge.label}
            </span>
            {/* Desktop pill badge */}
            <div
              className={`
              hidden md:block
              absolute top-3 left-3 z-20
              ${activeBadge.bg} ${activeBadge.text}
              px-3 py-1 rounded-full
              text-[9px] uppercase tracking-[0.22em] font-medium
            `}
            >
              {activeBadge.label}
            </div>
          </>
        )}

        {/* DISCOUNT % PILL (Desktop) */}
        {product.discountPercent && (
          <div
            className="
            hidden md:block
            absolute bottom-3 left-3 z-20
            bg-white/90 backdrop-blur-sm
            px-2.5 py-0.5 rounded-full
            text-[9px] font-bold text-[#6b5c4f] tracking-wide
            opacity-100 group-hover:opacity-0
            transition-opacity duration-300
          "
          >
            {product.discountPercent}% OFF
          </div>
        )}

        {/* MOBILE BOTTOM IMAGE INDICATOR LINE */}
        <div className="md:hidden absolute bottom-0 left-0 right-0 z-20 h-[1.5px] bg-[#e5e2dc] flex">
          <div
            className="h-full bg-[#1a1a1a]"
            style={{ width: `${100 / Math.max(allImages.length, 2)}%` }}
          />
        </div>
      </div>

      {/* BELOW-IMAGE INFO */}
      <div className="bg-white px-3 pt-2.5 pb-4 md:bg-transparent md:pt-3 md:px-1 md:pb-0">
        {mobileSubLabel && (
          <p className="md:hidden text-[9px] uppercase tracking-[0.08em] text-[#757575] mb-1 truncate">
            {mobileSubLabel}
          </p>
        )}
        <p className="text-[12px] md:text-[12.5px] leading-[1.35] text-[#1a1a1a] md:text-[#6b5c4f] line-clamp-2 md:truncate">
          {productName}
        </p>
        <div className="flex items-center justify-between mt-1.5 md:mt-1">
          <div className="flex items-center gap-2">
            <span className="text-[12px] md:text-[14px] font-medium md:font-semibold text-[#1a1a1a]">
              ₹{Number(currentPrice).toLocaleString("en-IN")}
            </span>
            {oldPrice && oldPrice > currentPrice && (
              <span className="text-[11px] md:text-[11.5px] text-gray-400 line-through">
                ₹{Number(oldPrice).toLocaleString("en-IN")}
              </span>
            )}
          </div>
          {product.rating && (
            <span className="hidden md:flex text-[11px] text-[#6b5c4f] items-center gap-1">
              ★ {product.rating}
              {product.reviewCount && (
                <span className="text-gray-400">({product.reviewCount})</span>
              )}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default Card;
