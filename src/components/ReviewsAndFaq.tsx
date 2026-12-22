import {
  BadgeCheck,
  ChevronDown,
  Mail,
  MessageSquarePlus,
  Send,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, PRODUCTS } from '../data/catalog';
import type { Review } from '../types/store';
import { validateEmail } from '../utils/storeLogic';

interface ReviewsAndFaqProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date' | 'verified'>) => void;
  subscribedEmail: string | null;
  onSubscribeNewsletter: (email: string) => void;
}

export function ReviewsAndFaq({
  reviews,
  onAddReview,
  subscribedEmail,
  onSubscribeNewsletter,
}: ReviewsAndFaqProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewProduct, setReviewProduct] = useState(PRODUCTS[0].model);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address (e.g. player@domain.com).');
      return;
    }
    setNewsletterError(null);
    onSubscribeNewsletter(newsletterEmail.trim());
    setNewsletterEmail('');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewAuthor.trim().length < 2 || reviewTitle.trim().length < 3 || reviewComment.trim().length < 10) {
      setReviewError('Please fill in your name, a short headline, and at least 10 characters of feedback.');
      return;
    }
    setReviewError(null);
    onAddReview({
      author: reviewAuthor.trim(),
      role: 'Verified GripLab Owner',
      productName: reviewProduct,
      rating: reviewRating,
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
    });
    setReviewAuthor('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setShowReviewForm(false);
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '4.9';

  return (
    <>
      {/* Customer Reviews Section */}
      <section id="reviews" className="border-t border-white/[0.07] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-emerald-300">Verified Feedback</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Trusted by Competitive Players
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                <span className="font-mono font-semibold tabular-nums text-amber-300">
                  {averageRating} / 5.0
                </span>{' '}
                average across {reviews.length} featured verified owner reports
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="inline-flex h-10 items-center gap-2 self-start rounded-xl border border-white/12 bg-white/[0.04] px-4 text-xs font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:bg-white/[0.08] sm:self-auto whitespace-nowrap"
            >
              <MessageSquarePlus className="h-4 w-4 text-cyan-400" />
              {showReviewForm ? 'Cancel Review' : 'Write a Review'}
            </button>
          </div>

          {showReviewForm && (
            <form
              onSubmit={handleReviewSubmit}
              noValidate
              className="glass-panel mt-6 rounded-2xl p-5 sm:p-6"
            >
              <h3 className="text-base font-bold text-white">Share Your GripLab Experience</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="review-author" className="block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Taylor K."
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-white/[0.04] px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="review-product" className="block text-xs font-medium text-slate-300">
                    Controller Model
                  </label>
                  <select
                    id="review-product"
                    value={reviewProduct}
                    onChange={(e) => setReviewProduct(e.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#0d1322] px-3 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={`${p.brand} ${p.model}`}>
                        {p.brand} {p.model}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="review-rating" className="block text-xs font-medium text-slate-300">
                    Rating
                  </label>
                  <select
                    id="review-rating"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-[#0d1322] px-3 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
                  >
                    <option value={5}>5 Stars — Outstanding</option>
                    <option value={4}>4 Stars — Very Good</option>
                    <option value={3}>3 Stars — Solid</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="review-title" className="block text-xs font-medium text-slate-300">
                    Headline
                  </label>
                  <input
                    id="review-title"
                    type="text"
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="Crisp hair triggers and zero drift"
                    className="mt-1 h-10 w-full rounded-lg border border-white/12 bg-white/[0.04] px-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="review-comment" className="block text-xs font-medium text-slate-300">
                    Review Details
                  </label>
                  <textarea
                    id="review-comment"
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Tell other players about grip comfort, latency, battery life, and stick feel..."
                    className="mt-1 w-full rounded-lg border border-white/12 bg-white/[0.04] p-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>
              </div>
              {reviewError && (
                <p role="alert" className="mt-3 text-xs text-rose-400">
                  {reviewError}
                </p>
              )}
              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-violet-600 px-5 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  Publish Review
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="glass-panel flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < review.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs text-slate-400">{review.date}</span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-white">{review.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{review.comment}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3.5 text-xs">
                  <div>
                    <span className="font-semibold text-white">{review.author}</span>
                    <span className="mx-1.5 text-slate-600">·</span>
                    <span className="text-slate-400">{review.role}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-300">
                    {review.verified && <BadgeCheck className="h-4 w-4 text-emerald-400" />}
                    <span className="font-medium">{review.productName}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion & Newsletter Support Section */}
      <section id="support" className="border-t border-white/[0.07] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* FAQ Accordion */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-cyan-300">Support &amp; Technical FAQ</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Common Questions
              </h2>

              <div className="mt-6 space-y-3">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="glass-panel overflow-hidden rounded-xl border border-white/[0.08]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
                      >
                        <div>
                          <span className="block text-[11px] font-medium text-cyan-300">
                            {item.category}
                          </span>
                          <span className="mt-0.5 block text-sm font-semibold text-white">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4.5 w-4.5 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-cyan-300' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div
                          id={`faq-panel-${item.id}`}
                          className="border-t border-white/[0.07] px-5 py-4 text-sm leading-relaxed text-slate-300"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Newsletter Glass Card */}
            <div className="lg:col-span-5">
              <div className="glass-panel sticky top-24 rounded-2xl p-6 sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">
                  Join the GripLab Drop List
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Get early access to limited Hall Effect colorways, firmware tuning updates, and
                  subscriber-only hardware deals. Use code{' '}
                  <strong className="font-mono text-cyan-300">SAVE10</strong> anytime for 10% off.
                </p>

                {subscribedEmail ? (
                  <div className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                    <p className="font-semibold text-emerald-300">You are subscribed!</p>
                    <p className="mt-1 text-xs text-emerald-100/90">
                      Drops and tuning releases will be sent to{' '}
                      <span className="font-mono">{subscribedEmail}</span>.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} noValidate className="mt-5 space-y-3">
                    <div>
                      <label htmlFor="newsletter-email" className="sr-only">
                        Email address for newsletter
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterError) setNewsletterError(null);
                        }}
                        placeholder="you@domain.com"
                        aria-invalid={Boolean(newsletterError)}
                        className="h-11 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                      />
                      {newsletterError && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {newsletterError}
                        </p>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
                    >
                      <Send className="h-4 w-4" />
                      Subscribe for Drops
                    </button>
                  </form>
                )}

                <div className="mt-6 border-t border-white/10 pt-5 text-xs text-slate-400">
                  <p className="font-semibold text-slate-200">Direct Hardware Support</p>
                  <p className="mt-1">
                    Firmware calibration &amp; warranty claims: Mon–Sat, 9am–7pm PST · Avg response
                    under 2 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
