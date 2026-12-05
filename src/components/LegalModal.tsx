import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, FileText } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  const { data } = useData();
  const siteName = data?.settings.siteName || 'Dream Routes Tourism LLC';

  return (
    <AnimatePresence>
      {docType && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/80 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={docType === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-surface border border-text/15 rounded-2xl p-6 md:p-8 shadow-2xl max-h-[85vh] overflow-y-auto text-text"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal document"
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-text/10 transition-colors cursor-pointer"
            >
              <X size={20} className="text-text/60" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                {docType === 'privacy' ? <Shield size={18} /> : <FileText size={18} />}
              </div>
              <div>
                <h2 className="text-xl font-bold uppercase tracking-widest">
                  {docType === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
                </h2>
                <p className="text-xs text-text/50">{siteName}</p>
              </div>
            </div>

            {docType === 'privacy' ? (
              <div className="space-y-4 text-sm leading-relaxed text-text/80 font-light">
                <p>
                  {siteName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your privacy and is committed to protecting the personal information you share when exploring or booking travel services with us.
                </p>
                <h3 className="text-xs font-bold uppercase tracking-widest text-accent pt-2">Information We Collect</h3>
                <p>
                  When you submit a booking request, contact inquiry, or newsletter subscription, we collect the details you provide—such as your name, email address, phone number, and travel preferences—solely to respond to your request, arrange travel services, or send updates you opted into.
                </p>
                <h3 className="text-xs font-bold uppercase tracking-widest text-accent pt-2">Cookies &amp; Preferences</h3>
                <p>
                  We store essential preferences (such as your dark/light theme choice and cookie consent selection) locally in your browser. You can update your cookie choice anytime using the Cookie Preferences link in the footer.
                </p>
                <h3 className="text-xs font-bold uppercase tracking-widest text-accent pt-2">Contact</h3>
                <p>
                  For privacy questions or data removal requests, email us at{' '}
                  <a href="mailto:info@dreamroutestourism.com" className="text-accent hover:underline">
                    info@dreamroutestourism.com
                  </a>{' '}
                  or call +971 04 220 7472 (905, Abraj Centre, Naif Deira, Dubai, UAE).
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-sm leading-relaxed text-text/80 font-light">
                <p>
                  By accessing this website and requesting travel services through {siteName}, you agree to the following terms and conditions.
                </p>
                <h3 className="text-xs font-bold uppercase tracking-widest text-accent pt-2">Bookings &amp; Pricing</h3>
                <p>
                  All tour packages, yacht charters, hotel stays, and visa services listed on our website are subject to availability and final confirmation. Displayed prices are starting rates and may vary based on travel dates, group size, and seasonal availability.
                </p>
                <h3 className="text-xs font-bold uppercase tracking-widest text-accent pt-2">Visas &amp; Travel Documents</h3>
                <p>
                  Travelers are responsible for providing accurate passport and supporting documents. Visa approval timelines and decisions remain subject to the relevant immigration authorities.
                </p>
                <h3 className="text-xs font-bold uppercase tracking-widest text-accent pt-2">Cancellations &amp; Support</h3>
                <p>
                  Modification or cancellation terms depend on the specific tour, airline, or charter provider and will be shared prior to booking confirmation. For assistance, contact{' '}
                  <a href="mailto:info@dreamroutestourism.com" className="text-accent hover:underline">
                    info@dreamroutestourism.com
                  </a>
                  .
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
