import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ExternalLink, Copy, Check } from "lucide-react";
import GoogleReviewSection from "../../components/GoogleReviewSection";
import {
  GOOGLE_REVIEW_URL,
  CLIENT_TESTIMONIALS,
} from "../../data/reviewsData";

export default function Reviews() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(GOOGLE_REVIEW_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-white md:bg-[#faf8f5] min-h-screen">
      {/* Top Page Header */}
      <div className="px-4 md:px-8 pt-5 pb-4 md:py-10 border-b border-[#ebe7e0] bg-white">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#8a7f72]">
              MiniMe Community
            </p>
            <h1 className="text-[16px] sm:text-3xl font-medium md:font-light uppercase md:normal-case tracking-[0.12em] md:tracking-normal text-[#1a1a1a] mt-1">
              Customer Reviews
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1a1a1a] text-white text-[11px] uppercase tracking-[0.12em] hover:opacity-90 transition"
            >
              <span>Write a Review</span>
              <ExternalLink size={12} />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#d6d1c8] bg-white text-[#1a1a1a] text-[11px] uppercase tracking-[0.12em] hover:border-[#1a1a1a] transition cursor-pointer"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? "Copied" : "Copy Link"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Dark Editorial QR + Testimonial Showcase */}
      <GoogleReviewSection />

      {/* All Reviews Editorial Grid */}
      <section className="max-w-6xl mx-auto px-0 md:px-8 py-10 md:py-16">
        <div className="px-4 md:px-0 pb-4 md:pb-8 flex items-center justify-between border-b border-[#ebe7e0] md:border-b-0">
          <h2 className="text-[13px] md:text-2xl font-medium md:font-light uppercase md:normal-case tracking-[0.12em] md:tracking-normal text-[#1a1a1a]">
            Recent Feedback ({CLIENT_TESTIMONIALS.length})
          </h2>
          <Link
            to="/collection"
            className="text-[12px] text-[#1a1a1a] underline underline-offset-4"
          >
            Shop Collection
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-[#ebe7e0] border-b border-[#ebe7e0] md:bg-transparent md:border-b-0 md:gap-6">
          {CLIENT_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white p-5 md:p-7 md:border md:border-[#e6e1d8] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      className="text-[#C9A66B] fill-[#C9A66B]"
                    />
                  ))}
                </div>
                <p className="text-[13px] md:text-[14px] leading-[1.75] text-[#333]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#f0ece5] flex items-center justify-between gap-2">
                <div>
                  <p className="text-[13px] font-medium text-[#1a1a1a]">
                    {item.name}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.1em] text-[#8a8278] mt-0.5">
                    {item.tag}
                  </p>
                </div>
                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#1a1a1a] underline underline-offset-4 shrink-0"
                >
                  Google
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
