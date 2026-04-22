import { Trash2, Plus } from "lucide-react";

function WishlistPopup({
  wishlist,
  setWishlist,
  setIsWishlistOpen,
  setCart,
}) {
  const handleRemove = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  return (
    <div
      className="
        fixed top-20 left-1/2 -translate-x-1/2
        w-[calc(100vw-2rem)] max-w-[380px]
        bg-white text-black rounded-xl shadow-xl z-50
        max-h-[80vh] overflow-hidden
        sm:absolute sm:top-auto sm:left-auto sm:translate-x-0 sm:right-0 sm:mt-3 sm:w-[380px]
      "
    >
      {/* HEADER */}
      <div className="p-4 border-b">
        <h2 className="font-bold text-lg">Your Wishlist</h2>
      </div>

      {/* EMPTY */}
      {wishlist.length === 0 ? (
        <div className="p-4 flex flex-col items-center gap-3">
          <p className="text-gray-500 text-sm">
            Your wishlist is empty.
          </p>

          <button
            onClick={() => {
              setIsWishlistOpen(false);
              document
                .getElementById("products")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
          >
            Find Something You Love
          </button>
        </div>
      ) : (
        <>
          {/* SCROLL AREA (как в корзине) */}
          <div className="p-4 flex flex-col gap-4 max-h-[42vh] overflow-y-auto">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 border-b pb-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-14 object-contain bg-gray-50 rounded p-1 shrink-0"
                  />

                  <div className="min-w-0">
                    <p className="text-sm font-semibold line-clamp-1">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="p-2 rounded hover:bg-gray-100 transition"
                    title="Add to cart"
                  >
                    <Plus size={16} />
                  </button>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="p-2 rounded hover:bg-gray-100 hover:text-red-600 transition"
                    title="Remove from wishlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* FOOTER (как в корзине) */}
          <div className="p-4 border-t bg-white">
            <div className="flex gap-2">
              <button
                onClick={() => setWishlist([])}
                className="w-full border border-gray-300 py-2 rounded hover:bg-gray-100 transition"
              >
                Clear All
              </button>

              <button
                onClick={() => setIsWishlistOpen(false)}
                className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default WishlistPopup;