import { Plus, Trash2, Heart } from "lucide-react";

function ProductCard({
  product,
  onAddToCart,
  onRemoveFromCart,
  wishlist,
  setWishlist,
}) {
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const handleToggleWishlist = () => {
    if (isWishlisted) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
    } else {
      setWishlist((prev) => [...prev, product]);
    }
  };

  return (
    <div className="group bg-white h-full flex flex-col">
      <div className="relative bg-gray-50 p-6 overflow-hidden">
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/90 shadow-sm transition ${
            isWishlisted
              ? "opacity-100 text-red-500"
              : "opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-500"
          }`}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={15} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        <div className="h-52 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full object-contain transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      </div>

      <div className="mt-4 px-2 pb-4 flex flex-col flex-1">
        <h3 className="text-sm text-gray-800 leading-snug line-clamp-2 min-h-[3.5rem]">
          {product.title}
        </h3>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <p className="text-sm text-gray-500">${product.price.toFixed(2)}</p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAddToCart(product)}
              className="p-2 rounded hover:bg-gray-100 transition"
            >
              <Plus size={18} />
            </button>

            <button
              onClick={() => onRemoveFromCart(product.id)}
              className="p-2 rounded hover:bg-gray-100 hover:text-red-600 transition"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;