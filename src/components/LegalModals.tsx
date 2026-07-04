import React from "react";
import { X, ShieldCheck, Scale, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BRAND_NAME, EMAIL } from "../data";

interface LegalModalProps {
  isOpen: boolean;
  type: "privacy" | "terms";
  onClose: () => void;
}

export default function LegalModals({ isOpen, type, onClose }: LegalModalProps) {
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

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="fixed inset-x-4 top-[10%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:max-w-xl z-50 bg-white p-6 md:p-8 rounded-3xl shadow-2xl border border-slate-100 max-h-[80vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                {type === "privacy" ? (
                  <>
                    <ShieldCheck className="h-5 w-5 text-blue-600" />
                    <span className="font-display text-lg font-bold text-slate-900">Privacy Policy</span>
                  </>
                ) : (
                  <>
                    <Scale className="h-5 w-5 text-blue-600" />
                    <span className="font-display text-lg font-bold text-slate-900">Terms & Conditions</span>
                  </>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Legal Body */}
            <div className="flex-1 overflow-y-auto py-5 space-y-4 text-xs text-slate-600 leading-relaxed font-light">
              {type === "privacy" ? (
                <>
                  <p className="font-medium text-slate-800">Effective Date: July 4, 2026</p>
                  <p>
                    At <strong>{BRAND_NAME}</strong>, we respect your privacy and are committed to protecting any personal data you share with us. This policy describes how we collect, use, and safe-keep your data.
                  </p>
                  
                  <h4 className="font-bold text-slate-800 text-sm mt-3 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> 1. Data Collection
                  </h4>
                  <p>
                    When you order unique imported gadgets or toys through our online store, we collect details necessary to process delivery: Name, WhatsApp phone number, home shipping address, and city. This data is compiled solely to fulfill delivery and order tracking.
                  </p>

                  <h4 className="font-bold text-slate-800 text-sm mt-3 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> 2. WhatsApp Orders & Storage
                  </h4>
                  <p>
                    Because we optimize checkout through direct WhatsApp messaging, your order parameters and delivery details are transferred securely over WhatsApp end-to-end encrypted chats. We do not sell or lease your delivery data to third-party marketing companies.
                  </p>

                  <h4 className="font-bold text-slate-800 text-sm mt-3 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> 3. Cash On Delivery Security
                  </h4>
                  <p>
                    We operate with nationwide Cash on Delivery (COD) services. All financial transactions happen in person at the time of package handover, ensuring no credit/debit card numbers are stored on our servers.
                  </p>

                  <h4 className="font-bold text-slate-800 text-sm mt-3 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> 4. Contact Us
                  </h4>
                  <p>
                    If you have questions about your data history, feel free to drop an email to <strong>{EMAIL}</strong>.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-medium text-slate-800">Last Updated: July 4, 2026</p>
                  <p>
                    By accessing and shopping on <strong>{BRAND_NAME}</strong>, you agree to comply with and be bound by the following Terms and Conditions of service.
                  </p>

                  <h4 className="font-bold text-slate-800 text-sm mt-3 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> 1. Product Authenticity & Import Quality
                  </h4>
                  <p>
                    We guarantee that all gadgets and toys in our shop are verified premium imports. Pre-shipment checks are run to ensure items match the visual and functional descriptions on our landing page.
                  </p>

                  <h4 className="font-bold text-slate-800 text-sm mt-3 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> 2. WhatsApp Order Placement
                  </h4>
                  <p>
                    Placing an order is initiated on-site and confirmed in writing over our WhatsApp hotline. An order is only considered finalized once our customer support agent receives delivery verbal or chat confirmation from the buyer.
                  </p>

                  <h4 className="font-bold text-slate-800 text-sm mt-3 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> 3. Deliveries & Returns
                  </h4>
                  <p>
                    Deliveries are dispatched nationwide via certified logistics providers. In case of any transport damage or wrong product received, customers are entitled to report it within 3 days of delivery to our WhatsApp support line for an exchange or cash refund.
                  </p>

                  <h4 className="font-bold text-slate-800 text-sm mt-3 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" /> 4. Limitation of Liability
                  </h4>
                  <p>
                    {BRAND_NAME} is not liable for injuries or damages caused by inappropriate toy usage. Please read product manuals or guides carefully, especially for remote control flying drones or helicopters.
                  </p>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 pt-4 text-right">
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all cursor-pointer"
              >
                Accept & Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
