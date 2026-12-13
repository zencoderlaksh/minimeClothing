import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { optimizeImageUrl } from "../../../utils/imageOptimizer";

const ProductGallery = ({ product, images }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoScrollRef = useRef(null);

  useEffect(() => {
    document.body.setAttribute("data-hero", "true");
    return () => document.body.removeAttribute("data-hero");
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goTo = (index) => {
    setCurrentIndex(index);
  };

  const startAutoScroll = useCallback(() => {
    if (autoScrollRef.current) clearInterval(autoScrollRef.current);

    autoScrollRef.current = setInterval(() => {
      goNext();
    }, 3000);
  }, [goNext]);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollRef.current) {
      clearInterval(autoScrollRef.current);
      autoScrollRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (images.length > 1) {
      startAutoScroll();
    }

    return stopAutoScroll;
  }, [images.length, startAutoScroll, stopAutoScroll]);

  const handleManualNav = (fn) => {
    stopAutoScroll();
    fn();
    setTimeout(startAutoScroll, 6000);
  };

  const currentImage = optimizeImageUrl(images[currentIndex], 1200);
  const nextImage = optimizeImageUrl(images[(currentIndex + 1) % images.length], 1200);

  return (
    <div
      className="relative w-full h-[68vh] sm:h-[78vh] lg:h-screen bg-[#ece9e4] group overflow-hidden -mt-[60px] md:-mt-[72px] lg:-mt-[90px]"
      onMouseEnter={stopAutoScroll}
      onMouseLeave={startAutoScroll}
    >
      {/* Top Scrim for Transparent Navbar Legibility */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/45 via-black/15 to-transparent z-20" />

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-[72px] md:top-[84px] lg:top-[100px] left-4 md:left-8 z-30 flex items-center gap-1 text-[11px] tracking-[0.15em] uppercase text-black/70 hover:text-black transition-colors bg-white/75 backdrop-blur-sm px-3 py-1.5 cursor-pointer"
      >
        <ChevronLeft size={13} />
        Back
      </button>

      {/* Mobile/Tablet = 1 Image | Laptop/Desktop = 2 Images */}
      <div className="absolute inset-0 flex">
        {/* Current Image */}
        <div className="w-full lg:w-1/2 h-full overflow-hidden">
          <img
            src={currentImage}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Second Image - Desktop Only */}
        <div className="hidden lg:block lg:w-1/2 h-full overflow-hidden">
          <img
            src={nextImage}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Main Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={() => handleManualNav(goPrev)}
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/75 backdrop-blur flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 hover:bg-white cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => handleManualNav(goNext)}
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/75 backdrop-blur flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 hover:bg-white cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      {/* Thumbnail Navigation */}
      {images.length > 1 && (
        <div className="absolute bottom-4 md:bottom-6 right-1/2 translate-x-1/2 lg:right-6 lg:translate-x-0 z-30 flex items-center gap-2 bg-black/35 backdrop-blur-md px-2.5 py-1.5 md:px-3 md:py-2 rounded-md max-w-[92vw] overflow-x-auto scrollbar-hide">
          {/* Thumbnails */}
          <div className="flex gap-1">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => handleManualNav(() => goTo(i))}
                className={`overflow-hidden transition-opacity duration-300 cursor-pointer ${
                  i === currentIndex ? "opacity-100 ring-1 ring-white" : "opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={optimizeImageUrl(img, 160)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-9 h-9 md:w-12 md:h-12 object-cover"
                />
              </button>
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="hidden sm:flex gap-1 ml-2">
            <button
              onClick={() => handleManualNav(goPrev)}
              className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>

            <button
              onClick={() => handleManualNav(goNext)}
              className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGallery;