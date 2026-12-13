import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { SlidersHorizontal } from "lucide-react";
import Card from "../../../components/Card";
import { heroImage3 } from "../../../assets/images";
import { fetchAllProductsCached } from "../../../utils/productCache";

const FeaturedCollection = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchNewArrivals = async () => {
      try {
        const products = await fetchAllProductsCached();
        if (!active) return;

        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const recent = products.filter(
          (p) => p.createdAt && new Date(p.createdAt) >= thirtyDaysAgo
        );
        setFeaturedProducts((recent.length > 0 ? recent : products).slice(0, 4));
      } catch (err) {
        console.error("Failed to fetch new arrivals", err);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchNewArrivals();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="bg-white md:bg-[#faf8f5] pt-2 pb-10 md:py-24">
      <div className="max-w-7xl mx-auto px-0 md:px-5">

        {/* Mobile Editorial Control Bar (matches Gucci collection strip) */}
        <div className="md:hidden px-4 py-3 flex items-center justify-between gap-3 text-[12px] text-[#1a1a1a] border-b border-[#ebe7e0]">
          <span>
            {featuredProducts.length > 0 ? `${featuredProducts.length} Items` : "Featured"} ·{" "}
            <Link to="/new" className="underline underline-offset-4">
              Recommended
            </Link>
          </span>
          <Link
            to="/collection"
            className="flex items-center gap-1.5 underline underline-offset-4 shrink-0"
          >
            <SlidersHorizontal size={13} strokeWidth={1.6} />
            Filter and sort
          </Link>
        </div>

        {/* Mobile Full-Bleed Editorial Banner */}
        <Link
          to="/new"
          className="md:hidden block relative w-full aspect-[4/4.2] overflow-hidden bg-[#1a1a1a]"
        >
          <img
            src={heroImage3}
            alt="Shop New Arrivals"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <span className="absolute bottom-5 left-4 text-[13px] text-white underline underline-offset-4 tracking-wide">
            Shop New Arrivals
          </span>
        </Link>

        {/* Desktop Header */}
        <div className="hidden md:flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">

          <div>
            <span className="text-sm uppercase tracking-[0.35em] text-[#b8a089]">
              New Collection
            </span>

            <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-light text-[#2d2d2d] leading-tight">
              Designed For
              <br />
              Everyday Elegance
            </h2>

            <p className="mt-5 max-w-xl text-gray-500 leading-relaxed">
              Discover timeless silhouettes, luxurious fabrics,
              and statement pieces crafted to elevate every moment.
            </p>
          </div>

          <Link
            to="/collection"
            className="
              group
              self-start
              lg:self-auto
              flex
              items-center
              gap-3
              text-[#2d2d2d]
              font-medium
            "
          >
            <span className="border-b border-[#d8c9bb] pb-1">
              Explore Collection
            </span>

            <div
              className="
                w-10
                h-10
                rounded-full
                border
                border-[#d8c9bb]
                flex
                items-center
                justify-center
                transition-all
                duration-300
                group-hover:translate-x-2
                group-hover:bg-[#efe7de]
              "
            >
              →
            </div>
          </Link>

        </div>

        {/* Products */}
        <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-[1px] bg-[#ebe7e0] border-b border-[#ebe7e0] md:bg-transparent md:border-b-0 md:gap-8">
          {loading ? (
            <div className="col-span-full bg-white md:bg-transparent flex justify-center py-20 text-[#8a8278] text-sm">Loading collection...</div>
          ) : featuredProducts.length > 0 ? (
            featuredProducts.map((product) => (
              <Card key={product._id} product={product} />
            ))
          ) : (
            <div className="col-span-full bg-white md:bg-transparent flex flex-col items-center justify-center py-16 px-4 text-center">
              <p className="text-[#8a8278] text-sm">No new arrivals found.</p>
              <Link to="/collection" className="mt-3 text-xs underline underline-offset-4 text-[#1a1a1a]">
                Browse Full Collection
              </Link>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 px-4 md:px-0 md:mt-20 flex justify-center">
          <Link
            to="/collection"
            className="
              group
              relative
              overflow-hidden
              w-full md:w-auto
              text-center
              px-10
              py-3.5 md:py-4
              rounded-none md:rounded-full
              border border-[#1a1a1a] md:border-none
              bg-white md:bg-[#efe7de]
              text-[#1a1a1a] md:text-[#2d2d2d]
              text-[12px] md:text-base
              uppercase md:normal-case
              tracking-[0.14em] md:tracking-wide
              font-medium
            "
          >
            <span className="relative z-10">
              View All Products
            </span>

            <div
              className="
                hidden md:block
                absolute
                inset-0
                bg-[#e2d4c5]
                scale-x-0
                origin-left
                transition-transform
                duration-500
                group-hover:scale-x-100
              "
            />

          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedCollection;