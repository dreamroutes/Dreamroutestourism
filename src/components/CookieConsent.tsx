import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cookie } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const CONSENT_STORAGE_KEY = 'dreamroutes_cookie_consent';
const CONSENT_COOKIE_NAME = 'cookie_consent';

type ConsentChoice = 'accepted' | 'rejected';

function getStoredConsent(): ConsentChoice | null {
  try {
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === 'accepted' || stored === 'rejected') {
      return stored;
    }
    const cookieMatch = document.cookie
      .split('; ')
      .find(row => row.startsWith(`${CONSENT_COOKIE_NAME}=`));
    const cookieVal = cookieMatch?.split('=')[1];
    if (cookieVal === 'accepted' || cookieVal === 'rejected') {
      return cookieVal;
    }
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function persistConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage access errors
  }
  document.cookie = `${CONSENT_COOKIE_NAME}=${choice}; path=/; max-age=31536000; SameSite=Lax`;
}

export function CookieConsent() {
  const { theme } = useTheme();
  const location = useLocation();
  const isLight = theme === 'light';
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!getStoredConsent()) {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener('open-cookie-consent', handleOpen);
    return () => window.removeEventListener('open-cookie-consent', handleOpen);
  }, []);

  const handleChoice = (choice: ConsentChoice) => {
    persistConsent(choice);
    setVisible(false);
  };

  if (location.pathname === '/admin' || location.pathname === '/dreamroutes') {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-24 left-4 right-4 md:bottom-6 md:left-6 md:right-auto md:max-w-lg z-40 rounded-2xl p-5 shadow-2xl backdrop-blur-xl"
          style={{
            background: isLight ? 'rgba(255, 255, 255, 0.96)' : 'rgba(14, 23, 36, 0.96)',
            border: isLight ? '1px solid rgba(200, 169, 110, 0.4)' : '1px solid rgba(200, 169, 110, 0.3)',
            boxShadow: isLight
              ? '0 20px 50px rgba(14, 23, 36, 0.14)'
              : '0 20px 50px rgba(0, 0, 0, 0.6)',
          }}
        >
          <div className="flex items-start gap-3.5">
            <div
              className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center"
              style={{
                background: isLight ? 'rgba(200, 169, 110, 0.16)' : 'rgba(200, 169, 110, 0.14)',
                color: isLight ? '#B48A45' : '#E8D5A8',
              }}
            >
              <Cookie size={18} />
            </div>

            <div className="flex-1 min-w-0">
              <h3
                className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${
                  isLight ? 'text-[#0E1724]' : 'text-[#F0EDE8]'
                }`}
                style={{ letterSpacing: '0.14em' }}
              >
                Cookie Preferences
              </h3>
              <p className={`text-xs leading-relaxed mb-4 ${isLight ? 'text-[#475569]' : 'text-[#CBD5E1]'}`}>
                We use cookies to enhance your browsing experience, remember your preferences, and analyze site traffic. Choose whether to accept or reject non-essential cookies.
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleChoice('accepted')}
                  className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:brightness-105 cursor-pointer"
                  style={{ background: '#C8A96E', color: '#080E18' }}
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice('rejected')}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isLight
                      ? 'text-[#334155] hover:bg-black/5'
                      : 'text-[#E2E8F0] hover:bg-white/10'
                  }`}
                  style={{
                    border: isLight ? '1px solid rgba(14, 23, 36, 0.18)' : '1px solid rgba(255, 255, 255, 0.18)',
                  }}
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
