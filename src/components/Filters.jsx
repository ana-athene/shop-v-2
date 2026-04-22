import { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, Check } from "lucide-react";

function Filters({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  sortOption,
  setSortOption,
}) {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const categoryRef = useRef(null);
  const sortRef = useRef(null);

  const categories = [
    { value: "", label: "All Categories" },
    { value: "electronics", label: "Electronics" },
    { value: "jewelery", label: "Jewelery" },
    { value: "men's clothing", label: "Men's Clothing" },
    { value: "women's clothing", label: "Women's Clothing" },
  ];

  const sortOptions = [
    { value: "", label: "Sort By" },
    { value: "price-low-high", label: "Price: Low to High" },
    { value: "price-high-low", label: "Price: High to Low" },
    { value: "rating-high-low", label: "Rating: High to Low" },
    { value: "popular", label: "Most Popular" },
    { value: "name-a-z", label: "Name: A to Z" },
  ];

  const handleReset = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setSortOption("");
    setIsCategoryOpen(false);
    setIsSortOpen(false);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setIsCategoryOpen(false);
      }

      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectedCategoryLabel =
    categories.find((item) => item.value === selectedCategory)?.label ||
    "All Categories";

  const selectedSortLabel =
    sortOptions.find((item) => item.value === sortOption)?.label || "Sort By";

  return (
    <div className="filters flex flex-col gap-3 mb-6 sm:flex-row sm:flex-wrap">
      <div className="relative w-full sm:flex-1 sm:min-w-[220px]">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          size={18}
        />

        <input
          type="text"
          placeholder="Find your next item..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-3 py-3 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      <div className="relative w-full sm:w-auto" ref={categoryRef}>
        <button
          type="button"
          onClick={() => {
            setIsCategoryOpen((prev) => !prev);
            setIsSortOpen(false);
          }}
          className="w-full sm:w-[210px] flex items-center justify-between bg-white border border-gray-300 rounded-lg py-3 px-3 text-sm text-left focus:outline-none focus:ring-2 focus:ring-black"
        >
          <span className="truncate">{selectedCategoryLabel}</span>
          <ChevronDown
            size={18}
            className={`transition ${isCategoryOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isCategoryOpen && (
          <div className="absolute left-0 mt-2 w-full sm:w-[210px] bg-white border border-gray-200 rounded-lg shadow-lg z-30 overflow-hidden">
            {categories.map((item) => (
              <button
                key={item.value || "all-categories"}
                type="button"
                onClick={() => {
                  setSelectedCategory(item.value);
                  setIsCategoryOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-3 text-sm text-left hover:bg-gray-50 transition"
              >
                <span>{item.label}</span>
                {selectedCategory === item.value && <Check size={16} />}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative w-full sm:w-auto" ref={sortRef}>
        <button
          type="button"
          onClick={() => {
            setIsSortOpen((prev) => !prev);
            setIsCategoryOpen(false);
          }}
          className="w-full sm:w-[210px] flex items-center justify-between bg-white border border-gray-300 rounded-lg py-3 px-3 text-sm text-left focus:outline-none focus:ring-2 focus:ring-black"
        >
          <span className="truncate">{selectedSortLabel}</span>
          <ChevronDown
            size={18}
            className={`transition ${isSortOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isSortOpen && (
          <div className="absolute left-0 mt-2 w-full sm:w-[210px] bg-white border border-gray-200 rounded-lg shadow-lg z-30 overflow-hidden">
            {sortOptions.map((item) => (
              <button
                key={item.value || "sort-default"}
                type="button"
                onClick={() => {
                  setSortOption(item.value);
                  setIsSortOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-3 text-sm text-left hover:bg-gray-50 transition"
              >
                <span>{item.label}</span>
                {sortOption === item.value && <Check size={16} />}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={handleReset}
        className="w-full sm:w-auto px-4 py-3 bg-black text-white rounded-lg text-sm hover:bg-gray-800 transition"
      >
        Reset Filters
      </button>
    </div>
  );
}

export default Filters;