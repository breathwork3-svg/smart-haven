import React, { useState, useEffect } from "react";
import { Star, MessageSquare, Check, Sparkles, User, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Review } from "../types";
import { REVIEWS } from "../data";

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [newAuthor, setNewAuthor] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Load reviews on mount (with fallback to default REVIEWS)
  useEffect(() => {
    const stored = localStorage.getItem("smart_haven_reviews");
    if (stored) {
      try {
        setReviewsList(JSON.parse(stored));
      } catch (e) {
        setReviewsList(REVIEWS);
      }
    } else {
      setReviewsList(REVIEWS);
    }
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) return;

    const addedReview: Review = {
      id: "user-" + Date.now(),
      author: newAuthor.trim(),
      rating: newRating,
      comment: newComment.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      verified: true,
    };

    const updated = [addedReview, ...reviewsList];
    setReviewsList(updated);
    localStorage.setItem("smart_haven_reviews", JSON.stringify(updated));

    // Reset inputs
    setNewAuthor("");
    setNewComment("");
    setNewRating(5);
    setIsSubmitSuccess(true);
    setTimeout(() => {
      setIsSubmitSuccess(false);
      setShowReviewForm(false);
    }, 2500);
  };

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700 uppercase tracking-widest">
            <Sparkles className="h-3.5 w-3.5 text-blue-500" />
            Social Proof
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            What Our Family of Customers Say
          </h2>
          <p className="text-slate-600 font-light leading-relaxed">
            Real satisfaction from verified families. Read honest reviews of our unique imported gadgets and customer experience.
          </p>
        </div>

        {/* Overall Rating Stats & Toggle Form Button */}
        <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="font-display text-4xl font-extrabold text-slate-900">4.8</div>
            <div>
              <div className="flex text-amber-500 justify-center md:justify-start">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-500" />
                ))}
              </div>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">Based on {reviewsList.length} Verified Reviews</div>
            </div>
          </div>

          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="w-full md:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold shadow-md cursor-pointer transition-colors"
          >
            {showReviewForm ? "Hide Writer" : "Write a Verified Review"}
          </button>
        </div>

        {/* Interactive Review Writing Panel */}
        <AnimatePresence>
          {showReviewForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <form 
                onSubmit={handleReviewSubmit}
                className="max-w-xl mx-auto p-6 rounded-3xl border border-slate-200 bg-white shadow-lg space-y-4"
              >
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2">Share Your Smart Haven Experience</h3>
                
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Product Star Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="p-1 cursor-pointer transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            star <= newRating ? "fill-amber-500 text-amber-500" : "text-slate-300"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Your Feedback</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us what you liked about the gadgets, toys, or WhatsApp order experience!"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitSuccess}
                  className={`w-full py-3.5 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSubmitSuccess
                      ? "bg-emerald-500 text-white"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20"
                  }`}
                >
                  {isSubmitSuccess ? (
                    <>
                      <Check className="h-4 w-4" />
                      Review Published Successfully!
                    </>
                  ) : (
                    <>
                      <MessageSquare className="h-4 w-4" />
                      Submit Public Review
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviewsList.map((review) => (
            <motion.div
              key={review.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col justify-between p-6 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all relative overflow-hidden"
            >
              <div className="space-y-3">
                {/* Stars and Verified Purchase Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating ? "fill-amber-500" : "text-slate-200"}`}
                      />
                    ))}
                  </div>

                  {review.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700 uppercase tracking-wide">
                      <Check className="h-3 w-3 stroke-[3px]" /> Verified Purchase
                    </span>
                  )}
                </div>

                {/* Comment */}
                <p className="text-sm text-slate-700 leading-relaxed font-light">
                  "{review.comment}"
                </p>
              </div>

              {/* Author & Date Footer info */}
              <div className="mt-5 pt-4 border-t border-slate-50 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                  <User className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{review.author}</h4>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                    <Calendar className="h-3 w-3" />
                    <span>{review.date}</span>
                  </div>
                </div>
              </div>

              {/* Subdued design watermarks */}
              <div className="absolute top-0 right-0 h-16 w-16 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
