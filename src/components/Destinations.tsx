import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { Link } from 'react-router-dom';
import { TiltCard } from './TiltCard';

export function Destinations({ onItemClick, onBookClick }: { onItemClick?: (item: any) => void, onBookClick?: () => void }) {
  const { data } = useData();
  const [filter, setFilter] = useState<'all' | 'fixed' | 'flexible'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const destinations = (data?.destinations || []).filter(dest =>
    filter === 'all' ? true : dest.departureType === filter
  );

  const visibleCount = isMobile ? 1 : 3;
  const maxIndex = Math.max(0, destinations.length - visibleCount);

  useEffect(() => {
    setCurrentIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const prev = () => setCurrentIndex(i => Math.max(0, i - 1));
  const next = () => setCurrentIndex(i => Math.min(maxIndex, i + 1));

  const visible = destinations.slice(currentIndex, currentIndex + visibleCount);

  return (
    <section id="destinations" className="py-14 md:py-28 section-overlay overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-16 gap-6 md:gap-8">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-3 md:mb-4"
            >
              Curated Experiences
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter mb-6 md:mb-8"
            >
              Hand-picked <br />
              <span className="font-serif italic text-accent">Destinations</span>
            </motion.h2>

            <div className="grid grid-cols-3 sm:inline-flex gap-1 p-1 bg-surface border border-text/10 rounded-full w-full sm:w-fit">
              {(['all', 'fixed', 'flexible'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => { setFilter(type); setCurrentIndex(0); }}
                  className={`px-2 sm:px-6 py-2.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider sm:tracking-widest text-center whitespace-nowrap transition-all ${
                    filter === type ? 'bg-accent text-primary' : 'hover:bg-text/5 text-text/50'
                  }`}
                >
                  {type === 'all' ? (
                    'All Tours'
                  ) : (
                    <>
                      <span className="sm:hidden">{type}</span>
                      <span className="hidden sm:inline">{`${type} departure`}</span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-8"
          >
            <Link to="/packages" className="flex items-center gap-2 group text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors">
              Explore All <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Carousel with side nav buttons */}
        <div className="relative">
          {/* Left Nav Button */}
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 md:-translate-x-5 z-20 w-9 h-9 md:w-12 md:h-12 rounded-full bg-surface/95 border border-text/15 flex items-center justify-center text-text hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300 shadow-xl disabled:opacity-20 disabled:cursor-not-allowed"
            aria-label="Previous destinations"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Cards */}
          <div
            className="overflow-hidden"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = touchStartX.current - e.changedTouches[0].clientX;
              if (delta > 45) next();
              if (delta < -45) prev();
              touchStartX.current = null;
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex + filter}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
              >
                {visible.map((dest, i) => (
                  <motion.div
                    key={dest.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="h-[300px] sm:h-[380px] md:h-[500px]"
                  >
                    <TiltCard className="group relative h-full w-full overflow-hidden rounded-2xl md:rounded-3xl" intensity={8} glare={true}>
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080E18] via-[#080E18]/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

                      <div className="absolute top-4 left-4 md:top-6 md:left-6">
                        <div className="px-3 py-1 rounded-full bg-accent/20 backdrop-blur-md border border-accent/40 text-accent text-[8px] font-bold uppercase tracking-widest shadow-sm">
                          {dest.departureType}
                        </div>
                      </div>

                      <div className="absolute inset-0 p-5 md:p-8 flex flex-col justify-end">
                        <div className="flex items-center gap-2 mb-1.5 md:mb-2">
                          <MapPin size={13} className="text-accent" />
                          <span className="text-[10px] uppercase tracking-widest font-bold text-gray-200">{dest.country}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2.5 md:mb-4 text-white">{dest.name}</h3>

                        <div className="flex items-center justify-between overflow-hidden">
                          <div className="space-y-1">
                            <p className="text-accent font-bold text-sm tracking-widest">
                              {data?.settings.currency || 'AED'} {dest.price}
                            </p>
                            <button
                              onClick={() => onItemClick?.(dest)}
                              className="text-[10px] font-bold uppercase tracking-widest text-white/70 hover:text-accent transition-colors"
                            >
                              More Information
                            </button>
                          </div>
                          <motion.div
                            onClick={onBookClick}
                            className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center text-[#080E18] cursor-pointer hover:bg-accent transition-colors shadow-md"
                          >
                            <ArrowUpRight size={20} />
                          </motion.div>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Nav Button */}
          <button
            onClick={next}
            disabled={currentIndex >= maxIndex}
            className="absolute right-2 md:right-0 top-1/2 -translate-y-1/2 md:translate-x-5 z-20 w-9 h-9 md:w-12 md:h-12 rounded-full bg-surface/95 border border-text/15 flex items-center justify-center text-text hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300 shadow-xl disabled:opacity-20 disabled:cursor-not-allowed"
            aria-label="Next destinations"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dot Indicators */}
          {destinations.length > visibleCount && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === currentIndex ? 'w-8 bg-accent' : 'w-2 bg-text/20'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
