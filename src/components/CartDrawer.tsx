import React, { useState } from "react";
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingCart, Truck, CreditCard, Sparkles, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product, CartItem } from "../types";
import { WHATSAPP_NUMBER } from "../data";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [shippingName, setShippingName] = useState("");
  const [shippingPhone, setShippingPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingCity, setShippingCity] = useState("");
  const [isOrderPlacing, setIsOrderPlacing] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const shippingThreshold = 2000;
  const deliveryCharge = subtotal >= shippingThreshold || subtotal === 0 ? 0 : 250;
  const totalAmount = subtotal + deliveryCharge;
  
  const amountNeededForFreeShipping = Math.max(0, shippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / shippingThreshold) * 100);

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !shippingPhone || !shippingAddress || !shippingCity) return;

    setIsOrderPlacing(true);

    // Build the beautiful text-based WhatsApp invoice message
    let orderText = `*🛒 SMART HAVEN - NEW ORDER PLACED*\n`;
    orderText += `===============================\n`;
    orderText += `*Customer Name:* ${shippingName}\n`;
    orderText += `*Phone/WhatsApp:* ${shippingPhone}\n`;
    orderText += `*Shipping Address:* ${shippingAddress}\n`;
    orderText += `*City:* ${shippingCity}\n`;
    orderText += `===============================\n\n`;
    orderText += `*📦 ORDERED ITEMS:*\n`;

    cartItems.forEach((item, index) => {
      const lineTotal = item.product.price * item.quantity;
      orderText += `${index + 1}. *${item.product.name}*\n`;
      orderText += `   Qty: ${item.quantity} x Rs. ${item.product.price.toLocaleString()} = *Rs. ${lineTotal.toLocaleString()}*\n`;
    });

    orderText += `\n===============================\n`;
    orderText += `*Items Subtotal:* Rs. ${subtotal.toLocaleString()}\n`;
    orderText += `*Delivery Charges:* ${deliveryCharge === 0 ? "FREE" : `Rs. ${deliveryCharge}`}\n`;
    orderText += `*Grand Total:* *Rs. ${totalAmount.toLocaleString()}*\n`;
    orderText += `===============================\n`;
    orderText += `*Payment Method:* Cash on Delivery (COD)\n\n`;
    orderText += `Please confirm my order and let me know the dispatch details. Thank you!`;

    // Encode URI
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;

    // Simulate placing order, clear cart, then redirect
    setTimeout(() => {
      setIsOrderPlacing(false);
      onClearCart();
      setShowCheckoutForm(false);
      onClose();
      // Redirect
      window.open(whatsappLink, "_blank");
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Cart Drawer Main Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-blue-600" />
                <span className="font-display text-lg font-bold text-slate-950">
                  Your Shopping Cart
                </span>
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart Contents Stage */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {cartItems.length === 0 ? (
                /* Empty Cart State */
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 text-slate-400 border border-dashed border-slate-200">
                    <ShoppingCart className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-800">
                      Your cart is empty
                    </h3>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1 leading-relaxed">
                      Looks like you haven't added any premium gadgets or toys to your cart yet. Explore our shop to get started!
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="bg-slate-900 hover:bg-black text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-sm cursor-pointer transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : !showCheckoutForm ? (
                /* Normal Cart Items List view */
                <>
                  {/* Free Delivery Bar Progress */}
                  <div className="bg-blue-50/50 rounded-2xl border border-blue-100/50 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-blue-700 font-semibold">
                      <Truck className="h-4 w-4 animate-bounce" />
                      {subtotal >= shippingThreshold ? (
                        <span>Congratulations! You have unlocked <span className="font-extrabold underline">FREE Shipping</span>!</span>
                      ) : (
                        <span>Add <span className="font-extrabold">Rs. {amountNeededForFreeShipping.toLocaleString()}</span> more for FREE Shipping!</span>
                      )}
                    </div>
                    
                    {/* Progress Bar Track */}
                    <div className="h-2 w-full rounded-full bg-slate-200/60 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${freeShippingProgress}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="flex items-center gap-4 p-3 rounded-2xl border border-slate-100 hover:border-slate-200/80 transition-all"
                      >
                        {/* Image stage */}
                        <div className="h-16 w-16 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center p-2 shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="max-h-12 max-w-full object-contain filter drop-shadow-sm"
                          />
                        </div>

                        {/* Title & Quantity selectors */}
                        <div className="flex-1 space-y-1">
                          <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                            {item.product.name}
                          </h4>
                          <div className="text-xs font-semibold text-blue-600">
                            Rs. {item.product.price.toLocaleString()}
                          </div>

                          {/* Qty and Delete widgets */}
                          <div className="flex items-center justify-between pt-1">
                            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, -1)}
                                className="p-1 text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2.5 text-xs font-bold text-slate-800">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, 1)}
                                className="p-1 text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-slate-400 hover:text-rose-500 p-1 rounded-md hover:bg-rose-50 transition-colors cursor-pointer"
                              title="Delete Item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </>
              ) : (
                /* Checkout Info Form view */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-100">
                    <CreditCard className="h-4 w-4" />
                    Cash on Delivery Shipping Details
                  </div>

                  <form id="checkout-drawer-form" onSubmit={handleWhatsAppCheckout} className="space-y-4 pt-1">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Receiver's Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Mohammad Ali"
                        value={shippingName}
                        onChange={(e) => setShippingName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">WhatsApp Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 0333 4733314"
                        value={shippingPhone}
                        onChange={(e) => setShippingPhone(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Complete Home Address *</label>
                      <input
                        type="text"
                        required
                        placeholder="House / Apartment #, Street Name"
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">City *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Lahore, Karachi, Islamabad"
                        value={shippingCity}
                        onChange={(e) => setShippingCity(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setShowCheckoutForm(false)}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-700 underline block text-center w-full"
                      >
                        ← Back to Cart Items list
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </div>

            {/* Bottom Checkout Action Panel */}
            {cartItems.length > 0 && (
              <div className="border-t border-slate-100 bg-slate-50 p-5 space-y-4">
                {/* Financial Math */}
                <div className="space-y-2.5">
                  <div className="flex justify-between text-xs text-slate-500 font-medium">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 font-medium">
                    <span>Delivery Charges</span>
                    <span>
                      {deliveryCharge === 0 ? (
                        <span className="text-emerald-600 font-bold">FREE</span>
                      ) : (
                        `Rs. ${deliveryCharge}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200/80 pt-3 text-sm font-extrabold text-slate-900">
                    <span>Grand Total (COD)</span>
                    <span className="text-blue-600 text-base">
                      Rs. {totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Main Action CTAs */}
                {!showCheckoutForm ? (
                  <button
                    onClick={() => setShowCheckoutForm(true)}
                    className="w-full py-4 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Proceed To Checkout (COD)
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-drawer-form"
                    disabled={isOrderPlacing}
                    className="w-full py-4 rounded-xl bg-green-500 hover:bg-green-600 text-white text-xs font-bold shadow-md shadow-green-500/10 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:bg-slate-400"
                  >
                    {isOrderPlacing ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Generating Order Ticket...
                      </>
                    ) : (
                      <>
                        <MessageCircle className="h-4 w-4 fill-white/10" />
                        Confirm & Order via WhatsApp
                      </>
                    )}
                  </button>
                )}
                
                <p className="text-[10px] text-center text-slate-400 font-medium leading-normal">
                  🚀 Smart Haven is a verified merchant. Nationwide door-step delivery in 2-4 working days. Cash on Delivery.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
