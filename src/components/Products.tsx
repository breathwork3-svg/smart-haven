import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Heart, ShoppingCart, MessageCircle, Star, Sparkles, X, Check, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { PRODUCTS, CATEGORIES, WHATSAPP_NUMBER } from "../data";

interface ProductsProps {
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: Product[];
  cartItems: { product: Product; quantity: number }[];
  searchQuery: string;
}

export default function Products({
  onAddToCart,
  onAddToWishlist,
  wishlist,
  cartItems,
  searchQuery,
}: ProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedQuickView, setSelectedQuickView] = useState<Product | null>(null);
  const [isAddedFeedback, setIsAddedFeedback] = useState<Record<string, boolean>>({});

  // Memoized filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Category Filter
    if (selectedCategory !== "All Products") {
      if (selectedCategory === "Trending Products") {
        result = result.filter((p) => p.isTrending);
      } else {
        result = result.filter((p) => p.category === selectedCategory);
      }
    }

    // Search Query Filter
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const isProductInWishlist = (id: string) => {
    return wishlist.some((p) => p.id === id);
  };

  const handleAddToCartWithFeedback = (product: Product) => {
    onAddToCart(product);
    setIsAddedFeedback((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setIsAddedFeedback((prev) => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <section id="shop" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            Curated Showroom
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Explore Our Imported Gems
          </h2>
          <p className="text-slate-600 font-light leading-relaxed">
            Beautifully crafted gadgets and toys with high QA verification. Every product is checked, packed with love, and ready to ship nationwide with Cash on Delivery.
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="mb-12 space-y-6">
          {/* Category Pills (Horizontal Scrollable) */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Summary and Sorter Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
            <div className="text-xs text-slate-500 font-medium">
              Showing <span className="text-slate-900 font-semibold">{filteredProducts.length}</span> of {PRODUCTS.length} Unique items
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
              <label htmlFor="sort-by" className="text-xs font-medium text-slate-600">Sort By:</label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 cursor-pointer"
              >
                <option value="featured">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Customer Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <ShieldAlert className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800 mb-1">No products found</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">
              We couldn't find any gadgets matching your filters or search of "{searchQuery}". Try selecting another category.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All Products");
                setSortBy("featured");
              }}
              className="mt-4 bg-slate-900 text-white font-semibold text-xs px-4 py-2 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => {
            const inWishlist = isProductInWishlist(product.id);
            const inCart = cartItems.some(item => item.product.id === product.id);

            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-xl hover:border-slate-200/80 transition-all duration-300"
              >
                {/* Floating Tags (Trending / Imported) */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                  {product.isTrending && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider shadow-sm">
                      Trending
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-0.5 text-[9px] font-semibold text-slate-100 uppercase tracking-wide">
                    Imported
                  </span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={() => onAddToWishlist(product)}
                  className={`absolute top-4 right-4 z-10 p-2 rounded-full shadow-sm bg-white border border-slate-100 cursor-pointer transition-colors ${
                    inWishlist ? "text-rose-600 hover:text-rose-700" : "text-slate-400 hover:text-rose-500"
                  }`}
                  title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                  <Heart className={`h-4.5 w-4.5 ${inWishlist ? "fill-rose-500" : ""}`} />
                </button>

                {/* Product Image Stage */}
                <div 
                  onClick={() => setSelectedQuickView(product)}
                  className="relative rounded-2xl bg-gradient-to-tr from-slate-50/50 to-blue-50/30 aspect-square mb-5 flex items-center justify-center p-6 overflow-hidden cursor-pointer"
                >
                  {/* Radial backlight */}
                  <div className="absolute h-32 w-32 rounded-full bg-blue-100/30 blur-xl group-hover:bg-blue-100/50 transition-colors" />
                  
                  <img
                    src={product.image}
                    alt={`${product.name} - Premium Imported Gadget/Toy at Smart Haven Pakistan`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="max-h-40 max-w-full object-contain filter drop-shadow-md group-hover:scale-108 transition-transform duration-500 relative z-10"
                  />

                  {/* Quick View Hover Indicator Overlay */}
                  <div className="absolute inset-0 bg-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/95 text-slate-800 text-[10px] font-extrabold px-3 py-1.5 rounded-full shadow-md backdrop-blur-sm tracking-wider uppercase">
                      Quick View
                    </span>
                  </div>
                </div>

                {/* Product Text Metadata */}
                <div className="flex-1 space-y-2 mb-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < Math.floor(product.rating) ? "fill-amber-500" : ""
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold text-slate-400">
                      ({product.reviewsCount} reviews)
                    </span>
                  </div>

                  {/* Title */}
                  <h3 
                    onClick={() => setSelectedQuickView(product)}
                    className="font-display text-base font-bold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer line-clamp-1"
                  >
                    {product.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Pricing & Checkout Operations */}
                <div className="space-y-3 pt-3 border-t border-slate-50">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase">Price</span>
                    <span className="font-display text-lg font-extrabold text-blue-600">
                      Rs. {product.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Action Row */}
                  <div className="grid grid-cols-2 gap-2">
                    {/* Add/Added to Cart */}
                    <button
                      onClick={() => handleAddToCartWithFeedback(product)}
                      className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer ${
                        isAddedFeedback[product.id]
                          ? "bg-emerald-500 text-white hover:bg-emerald-600"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                      }`}
                    >
                      {isAddedFeedback[product.id] ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Added
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-3.5 w-3.5" />
                          Cart
                        </>
                      )}
                    </button>

                    {/* Order via WhatsApp */}
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Smart%20Haven!%20I%20want%20to%20order%20the%20${encodeURIComponent(product.name)}%20(Price:%20Rs.%20${product.price})%20directly.%20Please%20let%20me%20know%20how%20to%20proceed.`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-green-500 hover:bg-green-600 py-2.5 text-xs font-bold text-white shadow-sm transition-all cursor-pointer"
                    >
                      <MessageCircle className="h-3.5 w-3.5 fill-white/10" />
                      Order
                    </a>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Quick View Detail Modal Overlay */}
      <AnimatePresence>
        {selectedQuickView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl p-6 md:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedQuickView(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
                {/* Image Showcase inside Modal */}
                <div className="relative rounded-2xl bg-gradient-to-tr from-slate-50 to-blue-50/50 p-6 flex items-center justify-center aspect-square">
                  <div className="absolute h-40 w-40 rounded-full bg-blue-100/40 blur-xl" />
                  <img
                    src={selectedQuickView.image}
                    alt={`${selectedQuickView.name} - Imported Gadget/Toy Specifications Detail`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="max-h-52 max-w-full object-contain relative z-10 filter drop-shadow-md"
                  />
                  {selectedQuickView.isTrending && (
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-blue-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                      Popular Pick
                    </span>
                  )}
                </div>

                {/* Text Metadata Details */}
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-extrabold tracking-widest text-blue-600 uppercase font-mono">
                      {selectedQuickView.category}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
                      {selectedQuickView.name}
                    </h3>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < Math.floor(selectedQuickView.rating) ? "fill-amber-500" : ""
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-700">
                      {selectedQuickView.rating} Stars
                    </span>
                    <span className="text-xs text-slate-400">
                      | {selectedQuickView.reviewsCount} verified purchase orders
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedQuickView.description}
                  </p>

                  <div className="pt-2">
                    <span className="text-xs font-semibold text-slate-400 tracking-wider block mb-1">Price</span>
                    <span className="font-display text-3xl font-extrabold text-slate-900">
                      Rs. {selectedQuickView.price.toLocaleString()}
                    </span>
                    <span className="text-xs font-medium text-emerald-600 ml-2 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                      In Stock
                    </span>
                  </div>

                  {/* Specifications table inside Quick View */}
                  <div className="pt-3 border-t border-slate-100 space-y-1 text-xs text-slate-500">
                    <div className="flex justify-between py-1 border-b border-slate-50">
                      <span className="font-medium text-slate-600">Origin</span>
                      <span>Imported (Checked Quality)</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-50">
                      <span className="font-medium text-slate-600">Warranty</span>
                      <span>Check warranty on arrival</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="font-medium text-slate-600">Delivery</span>
                      <span>Cash On Delivery (2-3 business days)</span>
                    </div>
                  </div>

                  {/* Actions inside Modal */}
                  <div className="pt-4 grid grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        handleAddToCartWithFeedback(selectedQuickView);
                      }}
                      className={`w-full py-3.5 rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 ${
                        isAddedFeedback[selectedQuickView.id]
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-900 hover:bg-black text-white"
                      }`}
                    >
                      {isAddedFeedback[selectedQuickView.id] ? (
                        <>
                          <Check className="h-4 w-4" />
                          Added to Shopping Cart
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-4 w-4" />
                          Add to Shopping Cart
                        </>
                      )}
                    </button>

                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Smart%20Haven!%20I%20want%20to%20place%20an%20order%20for%20the%20${encodeURIComponent(selectedQuickView.name)}%20(Price:%20Rs.%20${selectedQuickView.price})%20directly.%20Please%20verify%20delivery%20and%20details.`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3.5 rounded-xl bg-green-500 hover:bg-green-600 text-xs font-bold text-white shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 fill-white/10" />
                      Order via WhatsApp
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
