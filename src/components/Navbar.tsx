import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useData } from '../contexts/DataContext';
import { Link } from 'react-router-dom';

interface NavbarProps {
  onBookClick?: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { data } = useData();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinations', href: '/#destinations' },
    { name: 'Packages',    href: '/#packages' },
    { name: 'Services',    href: '/#services' },
    { name: 'About',       href: '/#about' },
    { name: 'Contact',     href: '/#contact' },
    { name: 'Connect',     href: '/dreamroutes' },
  ];

  const isLight = theme === 'light';

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'background 0.5s ease, padding 0.4s ease, border-color 0.4s ease',
        padding: isScrolled ? '1rem 0' : '1.75rem 0',
        background: isScrolled ? (isLight ? 'rgba(255,255,255,0.95)' : 'rgba(8,14,24,0.92)') : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: isScrolled ? (isLight ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(200,169,110,0.15)') : '1px solid transparent',
        boxShadow: isScrolled ? (isLight ? '0 4px 20px rgba(0,0,0,0.06)' : '0 4px 20px rgba(0,0,0,0.3)') : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="group-hover:scale-105 transition-transform duration-300 flex-shrink-0">
            <img
              src={data?.settings.logo || '/logo.png'}
              alt={data?.settings.siteName || 'Dream Routes Tourism'}
              className="h-10 w-auto object-contain"
              style={{ background: 'white', padding: '4px', borderRadius: '6px' }}
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const defaultColor = isScrolled && isLight ? '#0E1724' : '#F0EDE8';
            return (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] font-semibold tracking-widest uppercase transition-colors duration-300"
                style={{ color: defaultColor }}
                onMouseEnter={e => (e.currentTarget.style.color = '#C8A96E')}
                onMouseLeave={e => (e.currentTarget.style.color = defaultColor)}
              >
                {link.name}
              </a>
            );
          })}

          <button
            id="desktop-theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-full transition-colors cursor-pointer"
          >
            {theme === 'dark'
              ? <Sun size={18} style={{ color: '#C8A96E' }} />
              : <Moon size={18} style={{ color: isScrolled ? '#0E1724' : '#C8A96E' }} />}
          </button>

          <button
            onClick={onBookClick}
            className="rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background: '#C8A96E', color: '#080E18',
              padding: '0.6rem 1.4rem',
              boxShadow: '0 4px 16px rgba(200,169,110,0.25)',
            }}
          >
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button onClick={toggleTheme} aria-label="Toggle Theme" className="p-2 rounded-full">
            {theme === 'dark'
              ? <Sun size={19} style={{ color: '#C8A96E' }} />
              : <Moon size={19} style={{ color: isScrolled && isLight ? '#0E1724' : '#C8A96E' }} />}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ color: isScrolled && isLight ? '#0E1724' : '#F0EDE8' }}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen
              ? <X size={26} style={{ color: '#C8A96E' }} />
              : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{
              background: isLight ? 'rgba(255,255,255,0.98)' : 'rgba(8,14,24,0.97)',
              borderBottom: isLight ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(200,169,110,0.1)'
            }}
          >
            <div className="flex flex-col gap-1 p-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-semibold tracking-widest uppercase py-3 transition-colors duration-200"
                  style={{
                    color: isLight ? '#0E1724' : '#F0EDE8',
                    borderBottom: isLight ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => { setIsMobileMenuOpen(false); onBookClick?.(); }}
                className="w-full mt-5 rounded-full font-bold uppercase tracking-widest text-sm py-3.5 transition-all duration-300"
                style={{ background: '#C8A96E', color: '#080E18' }}
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
