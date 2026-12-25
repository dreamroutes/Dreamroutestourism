import { motion } from 'motion/react';
import { FileText, Plane, Hotel, ShieldCheck } from 'lucide-react';
import { useData } from '../contexts/DataContext';

const iconMap: Record<string, any> = {
  "0": <FileText className="w-5 h-5" />,
  "1": <Plane className="w-5 h-5" />,
  "2": <Hotel className="w-5 h-5" />,
};

export function Services({ onBookClick }: { onBookClick?: (service: any) => void }) {
  const { data } = useData();
  const services = data?.services || [];

  return (
    <section id="services" className="py-14 md:py-28 relative overflow-hidden" style={{ background: 'var(--surface)' }}>
      {/* Subtle glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(200,169,110,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-10 md:mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold uppercase tracking-[0.4em] mb-3 md:mb-4"
            style={{ color: '#C8A96E' }}
          >
            What We Offer
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-text"
          >
            Travel Solutions<br />
            <em style={{ fontFamily: '"DM Serif Display", serif', color: '#C8A96E', fontWeight: 400, fontStyle: 'italic' }}>
              Without Compromise
            </em>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 bg-surface border border-text/10 shadow-lg hover:border-accent/30 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="h-44 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: 'brightness(0.75) saturate(0.8)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
                {/* Icon badge */}
                <div
                  className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center bg-accent/15 border border-accent/30 text-accent"
                >
                  {iconMap[i] || <ShieldCheck className="w-5 h-5" />}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-7">
                <h3 className="text-lg font-bold mb-3 leading-snug text-text">
                  {service.title}
                </h3>
                <p className="text-sm font-light leading-relaxed mb-6 line-clamp-2 text-text/70">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-wider text-accent">
                    {data?.settings.currency || 'AED'} {service.price}
                  </span>
                  <button
                    onClick={() => onBookClick?.(service)}
                    className="text-[10px] font-bold uppercase tracking-widest pb-0.5 transition-all duration-200 text-text/70 border-b border-accent/40 hover:text-accent hover:border-accent"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
