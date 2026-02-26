import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Menu, X } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const WHATSAPP_URL = 'https://wa.me/919148872139';

function scrollTo(id: string) {
  const el = document.getElementById(id.replace('#', ''));
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-xs">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/assets/logo-1.png"
            alt="The Circle Creations"
            className="h-14 w-auto object-contain"
            onError={(e) => {
              const target = e.currentTarget as HTMLImageElement;
              target.src = '/assets/logo.png';
              target.onerror = () => {
                target.style.display = 'none';
              };
            }}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-sm font-semibold tracking-widest uppercase text-foreground/70 transition-colors hover:text-brand-gold cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-none bg-[#25D366] text-white font-semibold text-sm tracking-wide hover:bg-[#1ebe5d] transition-colors"
          >
            <SiWhatsapp className="h-4 w-4" />
            WhatsApp Us
          </a>
          <Button
            onClick={() => scrollTo('#contact')}
            className="bg-brand-black text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors font-semibold tracking-wide text-sm px-6 rounded-none"
          >
            Get In Touch
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                scrollTo(link.href);
                setMobileOpen(false);
              }}
              className="text-sm font-semibold tracking-widest uppercase text-foreground/70 hover:text-brand-gold text-left cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#25D366] text-white font-semibold text-sm tracking-wide hover:bg-[#1ebe5d] transition-colors w-full mt-2"
            onClick={() => setMobileOpen(false)}
          >
            <SiWhatsapp className="h-4 w-4" />
            WhatsApp Us
          </a>
          <Button
            onClick={() => {
              scrollTo('#contact');
              setMobileOpen(false);
            }}
            className="bg-brand-black text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors font-semibold tracking-wide text-sm rounded-none w-full"
          >
            Get In Touch
          </Button>
        </div>
      )}
    </header>
  );
}
