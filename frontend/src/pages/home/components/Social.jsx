import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Navigation } from "swiper/modules";
import { getInstagramEmbedUrl } from "../../../utils/instagramEmbed";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

const Social = () => {
  const [videos, setVideos] = useState([]);
  const [inView, setInView] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [videos.length]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/videos`);
        const data = await res.json();
        if (data.success && data.videos.length > 0) {
          setVideos(data.videos);
        }
      } catch (err) {
        console.error("Failed to fetch videos", err);
      }
    };
    fetchVideos();
  }, []);

  if (videos.length === 0) return null;
  return (
    <section ref={sectionRef} className="bg-[#f5f5f5] py-10 md:py-16 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-4">
        
        {/* Heading */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-5xl font-serif font-semibold">
            Let's Go Social!
          </h2>

          <p className="text-gray-500 mt-2 md:mt-3 text-sm md:text-lg">
            Follow us on Instagram
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[EffectCoverflow, Autoplay, Navigation]}
          effect="coverflow"
          centeredSlides={true}
          loop={true}
          navigation={true}
          grabCursor={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          slidesPerView={"auto"}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 250,
            modifier: 1.4,
            scale: 0.85,
          }}
          className="socialSwiper [&_.swiper-button-prev]:hidden [&_.swiper-button-next]:hidden md:[&_.swiper-button-prev]:flex md:[&_.swiper-button-next]:flex"
        >
          {videos.map((video, idx) => {
            const shouldLoad = inView && Math.abs(idx - activeSlide) <= 1;
            const igEmbedUrl = getInstagramEmbedUrl(video.url);
            return (
              <SwiperSlide
                key={video._id}
                className="!w-[240px] sm:!w-[280px] md:!w-[380px] lg:!w-[520px]"
              >
                <div className="relative overflow-hidden rounded-[30px] shadow-2xl bg-[#1a1a1a]">
                  {igEmbedUrl ? (
                    <iframe
                      src={shouldLoad ? igEmbedUrl : undefined}
                      title={`Instagram Reel ${idx + 1}`}
                      loading="lazy"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="
                        w-full
                        h-[320px]
                        sm:h-[400px]
                        md:h-[520px]
                        lg:h-[650px]
                        border-0
                        bg-white
                      "
                    />
                  ) : (
                    <video
                      src={shouldLoad ? video.url : undefined}
                      autoPlay={shouldLoad}
                      muted
                      loop
                      playsInline
                      preload={shouldLoad ? "metadata" : "none"}
                      className="
                        w-full
                        h-[320px]
                        sm:h-[400px]
                        md:h-[520px]
                        lg:h-[650px]
                        object-cover
                      "
                    />
                  )}

                  {/* Dark overlay on side slides (non-blocking for embeds) */}
                  <div className="slide-overlay pointer-events-none absolute inset-0 bg-black/30 rounded-[30px]" />
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Button */}
        <div className="flex justify-center mt-12">
          <a
            href="https://instagram.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-black
              text-white
              px-8
              py-3
              rounded-full
              font-medium
              hover:scale-105
              transition-all
            "
          >
            Visit Instagram
          </a>
        </div>
      </div>
    </section>
  );
};

export default Social;