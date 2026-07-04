import React, { useState, useEffect } from "react";
import { MessageCircle, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import WishlistModal from "./components/WishlistModal";
import LegalModals from "./components/LegalModals";

import { Product, CartItem } from "./types";
import { WHATSAPP_NUMBER, PRODUCTS } from "./data";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Drawer & Modal Triggers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<{ isOpen: boolean; type: "privacy" | "terms" }>({
    isOpen: false,
    type: "privacy",
  });

  // UI state
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load cart and wishlist from LocalStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem("smart_haven_cart");
    const storedWishlist = localStorage.getItem("smart_haven_wishlist");
    
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (e) {
        setCart([]);
      }
    }
    if (storedWishlist) {
      try {
        setWishlist(JSON.parse(storedWishlist));
      } catch (e) {
        setWishlist([]);
      }
    }

    // Scroll top listener
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic Page Title Optimization based on search query/interaction (SEO Best Practice)
  useEffect(() => {
    if (searchQuery.trim() !== "") {
      document.title = `Search Results for "${searchQuery}" | Smart Haven Pakistan`;
    } else {
      document.title = "Smart Haven | Unique Imported Gadgets & Kids Toys Pakistan";
    }
  }, [searchQuery]);

  // Sync state to LocalStorage on updates
  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem("smart_haven_cart", JSON.stringify(updatedCart));
  };

  const saveWishlistToStorage = (updatedWishlist: Product[]) => {
    setWishlist(updatedWishlist);
    localStorage.setItem("smart_haven_wishlist", JSON.stringify(updatedWishlist));
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    if (existingIndex > -1) {
      const copy = [...cart];
      copy[existingIndex].quantity += 1;
      saveCartToStorage(copy);
    } else {
      saveCartToStorage([...cart, { product, quantity: 1 }]);
    }
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    const copy = cart
      .map((item) => {
        if (item.product.id === productId) {
          return { ...item, quantity: item.quantity + delta };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);
    saveCartToStorage(copy);
  };

  const handleRemoveCartItem = (productId: string) => {
    const filtered = cart.filter((item) => item.product.id !== productId);
    saveCartToStorage(filtered);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    const exists = wishlist.some((p) => p.id === product.id);
    if (exists) {
      const filtered = wishlist.filter((p) => p.id !== product.id);
      saveWishlistToStorage(filtered);
    } else {
      saveWishlistToStorage([...wishlist, product]);
    }
  };

  const handleMoveWishlistToCart = (product: Product) => {
    handleAddToCart(product);
    const filteredWishlist = wishlist.filter((p) => p.id !== product.id);
    saveWishlistToStorage(filteredWishlist);
  };

  // Nav scroll helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Trigger scroll to section when search is performed to make catalog active
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query.trim() !== "") {
      scrollToSection("shop");
    }
  };

  // Generate Product schemas dynamically for e-commerce SEO
  const productsSchema = PRODUCTS.map((product) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    "name": `${product.name} | Premium Imported Gadget`,
    "image": `https://ais-pre-zekzayg5io4kopvjqsfzac-565312591251.asia-southeast1.run.app${product.image}`,
    "description": product.description,
    "sku": product.id,
    "mpn": product.id,
    "brand": {
      "@type": "Brand",
      "name": "Smart Haven"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://ais-pre-zekzayg5io4kopvjqsfzac-565312591251.asia-southeast1.run.app/#shop",
      "priceCurrency": "PKR",
      "price": product.price,
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Store",
        "name": "Smart Haven"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviewsCount,
      "bestRating": "5",
      "worstRating": "1"
    }
  }));

  // Generate Breadcrumb schema dynamically for search engine snippet listings
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://ais-pre-zekzayg5io4kopvjqsfzac-565312591251.asia-southeast1.run.app/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Shop Gadgets",
        "item": "https://ais-pre-zekzayg5io4kopvjqsfzac-565312591251.asia-southeast1.run.app/#shop"
      }
    ]
  };

  // Generate FAQ schema dynamically to display rich results on Google Search Engine Results Pages (SERPs)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Does Smart Haven offer Cash on Delivery (COD) in Pakistan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! We offer cash on delivery nationwide across Pakistan (including Karachi, Lahore, Islamabad, etc.), ensuring risk-free and convenient shopping."
        }
      },
      {
        "@type": "Question",
        "name": "What are the shipping charges for orders on Smart Haven?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We provide Free Delivery nationwide for all orders above Rs. 2,000. For orders below Rs. 2,000, a minimal, standard shipping charge is applied."
        }
      },
      {
        "@type": "Question",
        "name": "Are the gadgets and toys quality-checked at Smart Haven?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, every imported gadget and interactive toy undergoes strict quality inspections and dual testing before being packed and dispatched to ensure 100% satisfaction."
        }
      },
      {
        "@type": "Question",
        "name": "How do I place an order via WhatsApp at Smart Haven?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Simply click the 'Order' button on any product card, and it will generate a pre-filled direct support chat so you can place your order with our friendly team on WhatsApp instantly."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-blue-600/10 selection:text-blue-600">
      
      {/* Premium Sticky Navigation */}
      <Header
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={handleSearchChange}
        scrollToSection={scrollToSection}
      />

      {/* Main Sections */}
      <main>
        {/* Hero Section with animated product displays */}
        <Hero onShopNowClick={() => scrollToSection("shop")} />

        {/* Dynamic Products Catalog Grid with state operations */}
        <Products
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleToggleWishlist}
          wishlist={wishlist}
          cartItems={cart}
          searchQuery={searchQuery}
        />

        {/* Why Choose Us Perks layout */}
        <WhyChooseUs />

        {/* Testimonials and Interactive Review Writer panel */}
        <Reviews />

        {/* About Curation, History, and generated Display Shelf render */}
        <About />

        {/* Contact direct details, Form submission, and Mock Map vector */}
        <Contact />
      </main>

      {/* Footer copyright, Quick Navigation Links, and Terms/Privacy Triggers */}
      <Footer
        scrollToSection={scrollToSection}
        onOpenPrivacy={() => setLegalModal({ isOpen: true, type: "privacy" })}
        onOpenTerms={() => setLegalModal({ isOpen: true, type: "terms" })}
      />

      {/* Slide-out Cart Drawer with nested checkout billing form */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Saved Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlist}
        onRemoveFromWishlist={handleToggleWishlist}
        onMoveToCart={handleMoveWishlistToCart}
      />

      {/* Legal Popups Modal */}
      <LegalModals
        isOpen={legalModal.isOpen}
        type={legalModal.type}
        onClose={() => setLegalModal({ isOpen: false, type: "privacy" })}
      />

      {/* FLOATING ACTION TELEMETRY BUTTONS */}
      
      {/* Floating Sticky Assist WhatsApp Icon */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Scroll To Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="p-3.5 rounded-full bg-white text-slate-800 shadow-xl border border-slate-200/80 hover:bg-slate-50 cursor-pointer transition-colors"
              title="Scroll back to top"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp Bubble */}
        <motion.a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Smart%20Haven!%20I%20have%20a%20question%20about%20your%20imported%20gadget%20products.`}
          target="_blank"
          rel="noreferrer"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl hover:bg-green-600 transition-all cursor-pointer"
          title="Direct WhatsApp Support Chat"
        >
          {/* Pulsating Ring Indicator */}
          <span className="absolute -inset-1 rounded-full border border-green-500/50 animate-ping opacity-75" />
          
          <MessageCircle className="h-7 w-7 fill-white/10" />

          {/* Expandable Chat Tooltip */}
          <span className="absolute right-16 scale-0 group-hover:scale-100 transition-all origin-right bg-slate-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl whitespace-nowrap shadow-xl">
            Chat with Support! 💬
          </span>
        </motion.a>
      </div>

      {/* JSON-LD Structured Data for Search Engine Optimization (SEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

    </div>
  );
}
