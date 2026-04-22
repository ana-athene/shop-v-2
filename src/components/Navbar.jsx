import { useState, useRef, useEffect } from "react";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Heart,
  Menu,
  X,
} from "lucide-react";
import WishlistPopup from "./WishlistPopup";

function Navbar({ cart, setCart, wishlist, setWishlist }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const cartRef = useRef(null);
  const wishlistRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (wishlistRef.current && !wishlistRef.current.contains(event.target)) {
        setIsWishlistOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleRemoveOne = (id) => {
    setCart((prev) => {
      const index = prev.findIndex((item) => item.id === id);
      if (index === -1) return prev;
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleRemoveGroup = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddOneMore = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const groupedCart = cart.reduce((acc, item) => {
    const existing = acc.find((p) => p.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-[min(100%,_1024px)] z-50">
      <div className="px-4">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled
              ? "bg-black/60 backdrop-blur-md shadow-lg rounded-2xl px-3 py-2"
              : "bg-transparent px-0 py-1"
          }`}
        >
          {/* LOGO */}
          <a href="/">
            <img
              className={`transition-all duration-300 cursor-pointer ${
                isScrolled ? "h-10" : "h-14"
              }`}
              src="./src/assets/logo.png"
              alt="Logo"
            />
          </a>

          {/* RIGHT */}
          <div className="flex items-center gap-3 text-white">
            {/* NAV */}
            <nav className="hidden lg:flex gap-5 text-sm">
              <a href="/" className="hover:underline">
                Home
              </a>

              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-white hover:text-gray-400 cursor-not-allowed transition"
              >
                Products
              </a>
            </nav>

            {/* WISHLIST */}
            <div className="relative" ref={wishlistRef}>
              <button
                onClick={() => {
                  setIsWishlistOpen((prev) => !prev);
                  setIsOpen(false);
                  setIsMobileMenuOpen(false);
                }}
                className="p-2 rounded-full hover:bg-white/10"
              >
                <Heart size={16} />
              </button>

              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
                  {wishlist.length}
                </span>
              )}

              {isWishlistOpen && (
                <WishlistPopup
                  wishlist={wishlist}
                  setWishlist={setWishlist}
                  setCart={setCart}
                  setIsWishlistOpen={setIsWishlistOpen}
                />
              )}
            </div>

            {/* CART */}
            <div className="relative" ref={cartRef}>
              <button
                onClick={() => {
                  setIsOpen((prev) => !prev);
                  setIsWishlistOpen(false);
                  setIsMobileMenuOpen(false);
                }}
                className="p-2 rounded-full hover:bg-white/10"
              >
                <ShoppingCart size={16} />
              </button>

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
                  {cart.length}
                </span>
              )}

              {isOpen && (
                <div
                  className="
                  fixed top-20 left-1/2 -translate-x-1/2
                  w-[calc(100vw-2rem)] max-w-[380px]
                  bg-white text-black rounded-xl shadow-xl z-50
                  max-h-[80vh] overflow-hidden
                  sm:absolute sm:top-auto sm:left-auto sm:translate-x-0 sm:right-0 sm:mt-3 sm:w-[380px]
                "
                >
                  <div className="p-4 border-b">
                    <h2 className="font-bold text-lg">Your Cart</h2>
                  </div>

                  {cart.length === 0 ? (
                    <div className="p-4 flex flex-col items-center gap-3">
                      <p className="text-gray-500 text-sm">
                        Your cart is empty.
                      </p>

                      <button
                        onClick={() => {
                          setIsOpen(false);
                          document
                            .getElementById("products")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="w-full bg-black text-white py-2 rounded"
                      >
                        Find Your Escape
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="p-4 flex flex-col gap-4 max-h-[42vh] overflow-y-auto">
                        {groupedCart.map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between gap-3 border-b pb-3"
                          >
                            <div className="flex gap-3">
                              <img
                                src={item.image}
                                className="w-14 h-14 object-contain"
                              />

                              <div>
                                <p className="text-sm font-semibold line-clamp-1">
                                  {item.title}
                                </p>
                                <p className="text-sm text-gray-500">
                                  ${item.price.toFixed(2)}
                                </p>

                                <div className="flex gap-2 mt-2">
                                  <button
                                    onClick={() => handleRemoveOne(item.id)}
                                  >
                                    <Minus size={14} />
                                  </button>

                                  <span>{item.quantity}</span>

                                  <button
                                    onClick={() => handleAddOneMore(item)}
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>
                              </div>
                            </div>

                            <button
                              onClick={() => handleRemoveGroup(item.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 border-t">
                        <div className="flex justify-between mb-3 font-semibold">
                          <span>Total</span>
                          <span>${totalPrice.toFixed(2)}</span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={handleClearCart}
                            className="w-full border py-2 rounded hover:bg-gray-100"
                          >
                            Clear All
                          </button>

                          <button
                            disabled
                            className="w-full bg-gray-300 text-gray-500 py-2 rounded cursor-not-allowed"
                          >
                            Checkout
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* BURGER */}
            <div className="relative lg:hidden" ref={mobileMenuRef}>
              <button
                onClick={() => {
                  setIsMobileMenuOpen((prev) => !prev);
                  setIsOpen(false);
                  setIsWishlistOpen(false);
                }}
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>

              {isMobileMenuOpen && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[280px] bg-white text-black rounded-xl shadow p-3">
                  <a href="/" className="block py-2">
                    Home
                  </a>

                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="block py-2 text-black hover:text-gray-400 cursor-not-allowed"
                  >
                    Products
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;