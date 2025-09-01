'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Home, BookOpen, Folder, Mail } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigationItems = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Education', href: '/education', icon: BookOpen },
  { name: 'Projects', href: '/projects', icon: Folder },
  { name: 'Contact me', href: '/contact-me', icon: Mail },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show navbar when at the top (within 10px) or when scrolling up
      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px
        setIsVisible(false);
        setIsMenuOpen(false); // Close mobile menu when hiding navbar
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMenuOpen && !e.target.closest('nav')) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen && isMobile ? 'hidden' : '';
  }, [isMenuOpen, isMobile]);

  return (
    <nav className={`fixed top-6 right-6 z-50 font-medium transition-all duration-300 ease-in-out ${
      isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
    }`}>
      {/* Large Device Navigation - Always Visible */}
      <div className="hidden lg:block">
        <ul className="flex flex-row gap-3 p-4">
          {navigationItems.map((item, index) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'hover:bg-white/40 hover:text-black text-white'
                  }`}
                  aria-label={`Navigate to ${item.name}`}
                >
                  <item.icon
                    size={20}
                    className={`transition-transform ${
                      isActive ? 'text-black' : 'text-white/80'
                    } hover:scale-105`}
                  />
                  <span className="whitespace-nowrap">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile Navigation - Toggle Menu */}
      <div className="lg:hidden">
        {/* Toggle Button */}
        <button
          onClick={toggleMenu}
          className="p-2 rounded-xl bg-white/20 backdrop-blur-lg border border-white/30 shadow-xl hover:bg-white/40 transition-all duration-300"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <div
          className={`absolute top-14 right-0 w-56 rounded-xl overflow-hidden transition-all duration-300 ease-in-out transform ${
            isMenuOpen
              ? 'scale-100 opacity-100'
              : 'scale-95 opacity-0 pointer-events-none'
          } bg-white/30 backdrop-blur-md shadow-2xl border border-white/20`}
        >
          <ul className="flex flex-col gap-2 p-4">
            {navigationItems.map((item, index) => {
              const isActive = pathname === item.href;

              return (
                <li
                  key={item.name}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  className="animate-fade-in-up"
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-white text-black font-semibold shadow-sm'
                        : 'hover:bg-white/40 hover:text-black text-white'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                    aria-label={`Navigate to ${item.name}`}
                  >
                    <item.icon
                      size={18}
                      className={`transition-transform ${
                        isActive ? 'text-black' : 'text-white/80'
                      } group-hover:scale-105`}
                    />
                    <span>{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease both;
        }
      `}</style>
    </nav>
  );
}