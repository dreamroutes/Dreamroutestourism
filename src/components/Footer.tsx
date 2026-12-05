import React, { useState } from 'react';
import { Instagram, Twitter, Facebook, ArrowRight, Check, Loader2 } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useTheme } from '../contexts/ThemeContext';
import { LegalModal, LegalDocType } from './LegalModal';

const WEB3FORMS_ACCESS_KEY = 'ac92ac9a-c19a-4d16-beca-48430c2864ba';

export function Footer() {
  const { data } = useData();
  const { theme } = useTheme();
  const socials = data?.settings.socials;
  const isLight = theme === 'light';

  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail }),
      });
      const result = await res.json();

      if (!res.ok || !result.success) {
        setFeedback({
          type: 'error',
          text: result.error || 'Could not subscribe. Please check your email.',
        });
        return;
      }

      if (!result.alreadySubscribed) {
        try {
          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              access_key: WEB3FORMS_ACCESS_KEY,
              subject: 'New Newsletter Subscription - Dream Routes Tourism Website',
              from_name: 'Dream Routes Tourism Newsletter',
              email: trimmedEmail,
              message: `New newsletter subscriber: ${trimmedEmail}\nSubscribed at: ${new Date().toISOString()}`,
            }),
          });
        } catch (emailErr) {
          console.error('Newsletter notification email error:', emailErr);
        }
      }

      setFeedback({
        type: 'success',
        text: result.alreadySubscribed
          ? "You're already subscribed to our newsletter."
          : 'Thank you for subscribing!',
      });
      if (!result.alreadySubscribed) {
        setEmail('');
      }
    } catch (err) {
      console.error('Newsletter submit error:', err);
      setFeedback({
        type: 'error',
        text: 'Network error. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const socialIcons = [
    { Icon: Instagram, href: socials?.instagram },
    { Icon: Twitter,   href: socials?.twitter   },
    { Icon: Facebook,  href: socials?.facebook  },
  ];

  return (
    <footer
      id="footer"
      className="pt-20 pb-12 relative z-10 transition-colors duration-300"
      style={{
        background: isLight
          ? 'linear-gradient(180deg, rgba(248, 245, 238, 0.98) 0%, rgba(235, 228, 215, 0.99) 100%)'
          : 'linear-gradient(180deg, rgba(10, 18, 30, 0.96) 0%, rgba(6, 11, 19, 0.99) 100%)',
        borderTop: isLight ? '1px solid rgba(200, 169, 110, 0.35)' : '1px solid rgba(200, 169, 110, 0.3)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <img
                src={data?.settings.logo || '/logo.png'}
                alt={data?.settings.siteName || 'Dream Routes Tourism'}
                className="h-11 w-auto object-contain"
                style={{ background: 'white', padding: '5px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
              />
            </div>
            <div className="flex gap-3">
              {socialIcons.map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    border: isLight ? '1px solid rgba(200, 169, 110, 0.5)' : '1px solid rgba(200, 169, 110, 0.45)',
                    color: isLight ? '#B48A45' : '#E8D5A8',
                    background: isLight ? 'rgba(200, 169, 110, 0.15)' : 'rgba(200, 169, 110, 0.12)',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = '#C8A96E';
                    el.style.color = '#080E18';
                    el.style.borderColor = '#C8A96E';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = isLight ? 'rgba(200, 169, 110, 0.15)' : 'rgba(200, 169, 110, 0.12)';
                    el.style.color = isLight ? '#B48A45' : '#E8D5A8';
                    el.style.borderColor = isLight ? 'rgba(200, 169, 110, 0.5)' : 'rgba(200, 169, 110, 0.45)';
                  }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className={`text-xs font-bold uppercase tracking-widest mb-6 ${isLight ? 'text-[#B48A45]' : 'text-[#E8D5A8]'}`}
              style={{ letterSpacing: '0.18em' }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3.5">
              {[
                { name: 'Destinations', href: '/#destinations' },
                { name: 'Packages',     href: '/#packages'     },
                { name: 'Services',     href: '/#services'     },
                { name: 'About Us',     href: '/#about'        },
                { name: 'Contact',      href: '/#contact'      },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className={`text-xs uppercase tracking-widest font-medium transition-colors duration-200 inline-block ${
                      isLight ? 'text-[#475569] hover:text-[#B48A45]' : 'text-[#CBD5E1] hover:text-[#E8D5A8]'
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4
              className={`text-xs font-bold uppercase tracking-widest mb-6 ${isLight ? 'text-[#B48A45]' : 'text-[#E8D5A8]'}`}
              style={{ letterSpacing: '0.18em' }}
            >
              Newsletter
            </h4>
            <p className={`text-sm mb-6 font-normal leading-relaxed ${isLight ? 'text-[#334155]' : 'text-[#E2E8F0]'}`}>
              Subscribe for secret travel deals and curated tour itineraries.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2.5">
              <div
                className="flex items-center gap-2 rounded-full p-1.5 transition-colors"
                style={{
                  background: isLight ? '#FFFFFF' : 'rgba(255, 255, 255, 0.08)',
                  border: isFocused
                    ? `1px solid ${isLight ? '#B48A45' : '#E8D5A8'}`
                    : `1px solid ${isLight ? 'rgba(200, 169, 110, 0.45)' : 'rgba(200, 169, 110, 0.35)'}`,
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                  disabled={submitting}
                  className="flex-1 min-w-0 rounded-full bg-transparent pl-4 pr-2 py-2 text-sm focus:outline-none disabled:opacity-60"
                  style={{ color: isLight ? '#0E1724' : '#FFFFFF' }}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  aria-label="Subscribe"
                  className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  style={{ background: '#C8A96E', color: '#080E18' }}
                >
                  {submitting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : feedback?.type === 'success' ? (
                    <Check size={16} />
                  ) : (
                    <ArrowRight size={16} />
                  )}
                </button>
              </div>
              {feedback && (
                <p
                  role="status"
                  className={`text-xs pl-2 ${
                    feedback.type === 'success'
                      ? isLight ? 'text-emerald-700' : 'text-emerald-400'
                      : isLight ? 'text-red-600' : 'text-red-400'
                  }`}
                >
                  {feedback.text}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-5"
          style={{ borderTop: isLight ? '1px solid rgba(0, 0, 0, 0.08)' : '1px solid rgba(255, 255, 255, 0.1)' }}
        >
          <p className={`text-xs tracking-widest uppercase font-normal ${isLight ? 'text-[#64748B]' : 'text-[#94A3B8]'}`}>
            © {new Date().getFullYear()} Dream Route Tourism LLC. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className={`text-xs tracking-widest uppercase transition-colors duration-200 cursor-pointer ${
                isLight ? 'text-[#64748B] hover:text-[#B48A45]' : 'text-[#94A3B8] hover:text-[#E8D5A8]'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className={`text-xs tracking-widest uppercase transition-colors duration-200 cursor-pointer ${
                isLight ? 'text-[#64748B] hover:text-[#B48A45]' : 'text-[#94A3B8] hover:text-[#E8D5A8]'
              }`}
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-cookie-consent'))}
              className={`text-xs tracking-widest uppercase transition-colors duration-200 cursor-pointer ${
                isLight ? 'text-[#64748B] hover:text-[#B48A45]' : 'text-[#94A3B8] hover:text-[#E8D5A8]'
              }`}
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  );
}
