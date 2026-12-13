import { useState, useEffect } from "react";
import QRCode from "qrcode";
import { Star, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import {
  GOOGLE_REVIEW_URL,
  CLIENT_TESTIMONIALS,
} from "../data/reviewsData";

export default function GoogleReviewSection() {
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    QRCode.toDataURL(GOOGLE_REVIEW_URL, {
      width: 340,
      margin: 2,
      errorCorrectionLevel: "M",
      color: {
        dark: "#141311",
        light: "#ffffff",
      },
    })
      .then(setQrDataUrl)
      .catch((err) => console.error("Failed to generate QR code:", err));
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CLIENT_TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = CLIENT_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? CLIENT_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % CLIENT_TESTIMONIALS.length);
  };

  return (
    <section
      className="relative overflow-hidden bg-[#141311] text-white py-14 md:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle luxury warm-gold atmospheric backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 22% 38%, rgba(201,166,107,0.14), transparent 52%), radial-gradient(circle at 80% 70%, rgba(201,166,107,0.08), transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT — Scannable & Clickable Google Review QR Card */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Scan or Click to Review MiniMe Clothing on Google"
              className="group relative inline-flex flex-col items-center focus:outline-none"
            >
              {/* Decorative Gold Frame Corners */}
              <div className="relative p-3 sm:p-4">
                <span className="pointer-events-none absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-[#C9A66B]" />
                <span className="pointer-events-none absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-[#C9A66B]" />
                <span className="pointer-events-none absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-[#C9A66B]" />
                <span className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-[#C9A66B]" />

                <div className="bg-white p-3.5 sm:p-4 rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-[1.03]">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="QR Code to Review MiniMe Clothing on Google"
                      className="w-[185px] h-[185px] sm:w-[220px] sm:h-[220px] block"
                    />
                  ) : (
                    <div className="w-[185px] h-[185px] sm:w-[220px] sm:h-[220px] bg-gray-100 animate-pulse rounded" />
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-1">
                <p className="text-[14px] sm:text-[16px] font-medium tracking-wide text-white/95 group-hover:text-[#C9A66B] transition-colors">
                  Scan or Click to
                </p>
                <p className="text-[15px] sm:text-[17px] font-semibold tracking-wide text-white flex items-center justify-center gap-1.5 group-hover:text-[#C9A66B] transition-colors">
                  <span>Review Us on Google</span>
                  <ExternalLink size={15} className="text-[#C9A66B]" />
                </p>
              </div>
            </a>
          </div>

          {/* RIGHT — Clients Testimonial Slider */}
          <div className="lg:col-span-7 text-left">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A66B] font-medium">
              Clients Testimonial
            </p>

            <h2 className="mt-2.5 text-[24px] sm:text-[32px] lg:text-[40px] font-semibold leading-[1.2] text-white">
              What Our Clients Say About{" "}
              <span className="text-[#C9A66B]">MiniMe Clothing</span>
            </h2>

            <div className="w-12 h-[2px] bg-[#C9A66B] mt-4 mb-6" />

            {/* Star Rating */}
            <div className="flex items-center gap-1.5 mb-4" aria-label="5 out of 5 stars">
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  size={16}
                  className="text-[#C9A66B] fill-[#C9A66B]"
                />
              ))}
            </div>

            {/* Quote */}
            <p className="text-[14px] sm:text-[15.5px] leading-[1.8] text-white/85 min-h-[115px]">
              {current.quote}
            </p>

            {/* Author & Controls */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[15px] sm:text-[16px] font-semibold text-white">
                  {current.name}
                </p>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#C9A66B]/85 mt-0.5">
                  {current.tag}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 mr-1">
                  {CLIENT_TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View testimonial ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex
                          ? "w-6 bg-[#C9A66B]"
                          : "w-1.5 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:border-[#C9A66B] hover:text-[#C9A66B] transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:border-[#C9A66B] hover:text-[#C9A66B] transition-colors cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
