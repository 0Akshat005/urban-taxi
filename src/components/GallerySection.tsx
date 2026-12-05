import { motion, AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';

interface GalleryItem {
  url: string;
  mobileUrl?: string;
  poster: string;
  mobilePoster?: string;
  span: string;
  isCompactMobile?: boolean;
  lightboxClass: string;
  mobileLightboxClass?: string;
  badge: string;
  title: string;
  subtitle: string;
}

const galleryItems: GalleryItem[] = [
  {
    url: '/gallery/urbania-exterior.mp4',
    poster: '/gallery/urbania-exterior-poster.jpg',
    span: 'col-span-2 aspect-[6/5] md:aspect-auto md:col-span-2 md:row-span-2',
    lightboxClass: 'max-w-3xl aspect-[6/5] max-h-[80vh]',
    badge: '16+1 Minibus',
    title: 'Force Urbania Exterior',
    subtitle: 'Golden-hour walkaround • MH31GD1521',
  },
  {
    url: '/gallery/urbania-cabin-usb.mp4',
    poster: '/gallery/urbania-cabin-usb-poster.jpg',
    span: 'col-span-1 aspect-[4/5] sm:aspect-[6/5] md:aspect-auto md:col-span-1 md:row-span-1',
    isCompactMobile: true,
    lightboxClass: 'max-w-3xl aspect-[6/5] max-h-[80vh]',
    badge: 'Interior',
    title: 'Cabin & USB Charging',
    subtitle: 'Reclining aisle & seat USB ports',
  },
  {
    url: '/gallery/urbania-features.mp4',
    poster: '/gallery/urbania-features-poster.jpg',
    span: 'col-span-1 aspect-[4/5] sm:aspect-[6/5] md:aspect-auto md:col-span-1 md:row-span-1',
    isCompactMobile: true,
    lightboxClass: 'max-w-3xl aspect-[6/5] max-h-[80vh]',
    badge: 'Specials',
    title: 'Ice Box & Sofa-Cum-Bed',
    subtitle: 'Chilled water & last-row sofa bed',
  },
  {
    url: '/gallery/crysta-protocol.mp4',
    mobileUrl: '/gallery/crysta-protocol-mobile.mp4',
    poster: '/gallery/crysta-protocol-poster.jpg',
    mobilePoster: '/gallery/crysta-protocol-mobile-poster.jpg',
    span: 'col-span-2 aspect-[6/5] md:aspect-auto md:col-span-3 md:row-span-1',
    lightboxClass: 'max-w-6xl aspect-[18/5] max-h-[75vh]',
    mobileLightboxClass: 'max-w-3xl aspect-[6/5] max-h-[80vh]',
    badge: '6+1 VIP SUV',
    title: 'Toyota Innova Crysta Protocol',
    subtitle: 'MH31GD1763 • VIP cabin & white-towel protocol seats',
  },
];

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isDesktop = useIsDesktop();

  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;
  const resolveMedia = (item: GalleryItem) => ({
    src: !isDesktop && item.mobileUrl ? item.mobileUrl : item.url,
    poster: !isDesktop && item.mobilePoster ? item.mobilePoster : item.poster,
    lightboxClass:
      !isDesktop && item.mobileLightboxClass ? item.mobileLightboxClass : item.lightboxClass,
  });

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryItems.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, goNext, goPrev]);

  const activeMedia = activeItem ? resolveMedia(activeItem) : null;

  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-24 bg-[#0c0c0c] relative">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center mb-8 sm:mb-12 md:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-xs sm:text-sm tracking-[0.3em] uppercase mb-3 sm:mb-4 block"
          >
            Past Journeys
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-heading text-white mb-3 sm:mb-5"
          >
            A Glimpse of <span className="text-accent italic font-serif">Luxury</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 md:auto-rows-[275px] lg:auto-rows-[300px] gap-2.5 sm:gap-4 max-w-6xl mx-auto">
          {galleryItems.map((item, index) => {
            const media = resolveMedia(item);
            return (
              <motion.button
                type="button"
                key={media.src}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
                onClick={() => setActiveIndex(index)}
                aria-label={`Watch ${item.title}: ${item.subtitle}`}
                className={`group relative overflow-hidden rounded-xl cursor-pointer ${item.span} bg-[#141414] border border-white/10 hover:border-accent/45 shadow-2xl text-left transition-colors duration-300`}
              >
                <video
                  src={media.src}
                  poster={media.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                {/* Top badge + play circle sized safely for both 2-col mobile & desktop bento */}
                <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-3 sm:left-3 sm:right-3 flex items-center justify-between gap-1.5 z-20">
                  <span className="px-2 py-0.5 sm:px-2.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold text-accent truncate">
                    {item.badge}
                  </span>
                  <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-90 group-hover:opacity-100 group-hover:bg-accent group-hover:text-primary group-hover:border-accent transition-all duration-300 shrink-0">
                    <Play size={12} className="ml-0.5 sm:w-[14px] sm:h-[14px]" fill="currentColor" />
                  </span>
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/25 to-transparent z-10" />

                <div
                  className={`absolute bottom-0 left-0 right-0 z-20 ${
                    item.isCompactMobile
                      ? 'p-3 sm:p-5 md:p-6'
                      : 'p-3.5 pr-12 sm:p-5 sm:pr-6 md:p-6'
                  }`}
                >
                  <h3
                    className={`text-white font-heading leading-tight group-hover:text-accent transition-colors ${
                      item.isCompactMobile
                        ? 'text-sm sm:text-xl md:text-2xl'
                        : 'text-base sm:text-xl md:text-2xl'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-gray-300 font-light mt-0.5 line-clamp-1 ${
                      item.isCompactMobile ? 'text-[10px] sm:text-xs' : 'text-[11px] sm:text-xs'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                  <div className="w-6 sm:w-8 h-[2px] bg-accent mt-2 transition-all duration-300 group-hover:w-12 sm:group-hover:w-14" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Aspect-Matched Video Lightbox */}
      <AnimatePresence>
        {activeItem && activeMedia && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-lg p-3 sm:p-6"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close video preview"
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[110] w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative flex flex-col items-center w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`relative w-full ${activeMedia.lightboxClass} bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/15`}
              >
                <video
                  key={activeMedia.src}
                  src={activeMedia.src}
                  poster={activeMedia.poster}
                  autoPlay
                  loop
                  controls
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />

                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous showcase video"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-accent text-white hover:text-primary border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next showcase video"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-accent text-white hover:text-primary border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="mt-3 text-center px-2">
                <span className="text-[11px] uppercase tracking-widest text-accent font-semibold">
                  {activeItem.badge} • {activeIndex + 1} / {galleryItems.length}
                </span>
                <h3 className="text-white font-heading text-lg sm:text-xl mt-0.5">
                  {activeItem.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm font-light">
                  {activeItem.subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
