import React from "react";
import { X, Heart, ShoppingCart, Trash2, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
}

export default function WishlistModal({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveFromWishlist,
  onMoveToCart,
}: WishlistModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-[10%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:max-w-lg z-50 bg-white p-6 rounded-3xl shadow-2xl border border-slate-150 max-h-[80vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-500 fill-rose-500" />
                <span className="font-display text-lg font-bold text-slate-900">Your Saved Wishlist</span>
                <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-600">
                  {wishlistItems.length} items
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* List Body */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {wishlistItems.length === 0 ? (
                /* Empty Wishlist State */
                <div className="py-12 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400 border border-dashed border-slate-200">
                    <Heart className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Your wishlist is empty</h4>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1 leading-relaxed">
                      Browse our high-quality imported products and click the heart icon on any card to save it here!
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="bg-slate-900 hover:bg-black text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    Go Back To Shop
                  </button>
                </div>
              ) : (
                /* Saved Items mapping */
                <div className="space-y-3">
                  {wishlistItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-3 rounded-2xl border border-slate-100 hover:bg-slate-50/50 transition-colors"
                    >
                      {/* Thumbnail stage */}
                      <div className="h-14 w-14 bg-slate-50 rounded-xl flex items-center justify-center p-2 border border-slate-100 shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="max-h-10 max-w-full object-contain filter drop-shadow-sm"
                        />
                      </div>

                      {/* Text & pricing info */}
                      <div className="flex-1 min-w-0 space-y-0.5">
                        <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                          {item.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 font-medium">Category: {item.category}</p>
                        <div className="text-xs font-extrabold text-blue-600">
                          Rs. {item.price.toLocaleString()}
                        </div>
                      </div>

                      {/* Action Triggers */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        {/* Move/Add to Cart */}
                        <button
                          onClick={() => onMoveToCart(item)}
                          className="p-2 bg-slate-900 hover:bg-black text-white rounded-xl shadow-sm transition-colors cursor-pointer"
                          title="Move to Shopping Cart"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                        </button>

                        {/* Remove trash trigger */}
                        <button
                          onClick={() => onRemoveFromWishlist(item)}
                          className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-xl border border-slate-100 cursor-pointer transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {wishlistItems.length > 0 && (
              <div className="border-t border-slate-100 pt-4 text-center">
                <p className="text-[10px] text-slate-400 font-medium flex items-center justify-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                  Prices and stocks are reviewed on confirmation.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
