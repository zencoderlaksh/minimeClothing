import { Link } from "react-router-dom";
import Card from "../../components/Card";
import { useWishlistStore } from "../../stores/useWishlistStore";

const Wishlist = () => {
  const { wishlist } = useWishlistStore();

  return (
    <div
      className="
        pt-6 md:pt-20 pb-16
        bg-white md:bg-[#faf8f5]
        min-h-screen
      "
    >
      <div className="max-w-7xl mx-auto px-0 md:px-4">

        <div className="px-4 md:px-0 pb-4 md:pb-0 border-b border-[#ebe7e0] md:border-b-0 mb-0 md:mb-12 flex items-baseline justify-between">
          <h1
            className="
              text-[14px] md:text-5xl
              font-medium md:font-light
              uppercase md:normal-case
              tracking-[0.12em] md:tracking-normal
            "
          >
            Wishlist
          </h1>
          <span className="md:hidden text-[12px] text-[#666]">
            {wishlist.length} {wishlist.length === 1 ? "Item" : "Items"}
          </span>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-20 px-4">

            <h2 className="text-xl md:text-2xl">
              Your wishlist is empty
            </h2>

            <Link
              to="/collection"
              className="
                inline-block
                mt-6
                px-8
                py-3.5 md:py-4
                border border-[#1a1a1a]
                text-[12px] md:text-base
                uppercase md:normal-case
                tracking-[0.12em] md:tracking-normal
              "
            >
              Explore Collection
            </Link>

          </div>
        ) : (
          <div
            className="
              grid
              grid-cols-2
              lg:grid-cols-4
              gap-[1px] bg-[#ebe7e0] border-b border-[#ebe7e0]
              md:bg-transparent md:border-b-0 md:gap-6
            "
          >
            {wishlist.map((product) => (
              <Card
                key={product.id || product._id}
                product={product}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Wishlist;