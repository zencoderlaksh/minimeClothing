import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { top, whitedress, sequen, longsleeve } from "../../../assets/images";
import { fetchAllProductsCached } from "../../../utils/productCache";
import { optimizeImageUrl } from "../../../utils/imageOptimizer";

const FALLBACK_CATEGORIES = [
  { name: "Tops", image: top, link: "tops" },
  { name: "White Dresses", image: whitedress, link: "white-dresses" },
  { name: "Sequin Dresses", image: sequen, link: "sequin-dresses" },
  { name: "Long Sleeve", image: longsleeve, link: "long-sleeve-dresses" },
];

export default function Category() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchCategories = async () => {
      try {
        const products = await fetchAllProductsCached();
        if (!active) return;

        const uniqueCats = [];
        const seen = new Set();

        products.forEach((product) => {
          const catName = product.category;
          if (!seen.has(catName)) {
            seen.add(catName);
            uniqueCats.push({
              name: catName,
              image: optimizeImageUrl(product.images?.[0] || "", 320),
              link: catName.toLowerCase().replace(/\s+/g, "-"),
            });
          }
        });

        setCategories(uniqueCats.slice(0, 4));
      } catch (err) {
        console.error("Failed to fetch categories", err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchCategories();
    return () => {
      active = false;
    };
  }, []);

  const mobileCategories = categories.length > 0 ? categories : FALLBACK_CATEGORIES;

  return (
    <section className="bg-white lg:bg-[#F5F4ED] lg:py-16 overflow-hidden">
      {/* ── MOBILE VIEW (Editorial Horizontal Category Strip) ── */}
      <div className="lg:hidden">
        <div className="px-4 pt-4 pb-3 border-b border-[#ece8e1] flex items-center justify-between">
          <h2 className="text-[13px] font-medium tracking-[0.12em] uppercase text-[#1a1a1a]">
            MiniMe Edit
          </h2>
          <Link
            to="/collection"
            className="text-[12px] text-[#1a1a1a] underline underline-offset-4"
          >
            Shop All
          </Link>
        </div>

        <div className="flex gap-3 overflow-x-auto px-4 py-4 scrollbar-hide">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="shrink-0 w-[166px] h-[66px] bg-[#f5f3ef] border border-[#ebe7e0] animate-pulse"
              />
            ))
          ) : (
            mobileCategories.map((item, index) => (
              <Link
                key={index}
                to={`/collection/${item.link}`}
                className={`shrink-0 min-w-[162px] h-[66px] bg-white border flex items-center gap-3 pr-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-colors ${
                  index === 0 ? "border-[#1a1a1a]" : "border-[#e6e1d8]"
                }`}
              >
                <div className="w-[54px] h-full bg-[#f5f3ef] shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <span className="text-[12.5px] font-normal text-[#1a1a1a] whitespace-nowrap">
                  {item.name}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>

      {/* ── DESKTOP VIEW ── */}
      <div className="hidden lg:block max-w-[1800px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* LEFT SIDE */}
          <div className="px-6 lg:px-12 lg:w-[25%] flex flex-col justify-center">
            <div className="animate-[fadeUp_0.8s_ease-out]">
              <h2 className="text-5xl md:text-6xl font-serif text-[#222]">
                Just In
              </h2>
              <p className="mt-8 text-lg md:text-xl text-gray-700 leading-relaxed">
                Explore this season's newest arrivals and discover
                beautifully crafted pieces designed for modern elegance.
              </p>
              <Link
                to="/collection"
                className="inline-block mt-10 bg-[#1F1F23] text-white px-10 py-4 uppercase tracking-wide font-medium hover:scale-105 transition-all duration-300"
              >
                Shop Now
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:w-[75%]">
            <div className="flex lg:grid lg:grid-cols-4 gap-8 overflow-x-auto px-6 lg:px-0 scrollbar-hide">
              {loading ? (
                <div className="w-full text-center py-20 text-gray-500">Loading categories...</div>
              ) : categories.length > 0 ? (
                categories.map((item, index) => (
                  <Link
                    key={index}
                    to={`/collection/${item.link}`}
                    className="min-w-[220px] md:min-w-[260px] lg:min-w-0 group flex flex-col items-center"
                  >
                    <div className="overflow-hidden w-full aspect-[3/4] rounded-[20px]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="mt-6 text-center text-lg md:text-xl font-medium uppercase tracking-wide">
                      {item.name}
                    </h3>
                  </Link>
                ))
              ) : (
                <div className="w-full text-center py-20 text-gray-500">No categories found.</div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}