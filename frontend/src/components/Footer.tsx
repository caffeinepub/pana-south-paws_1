import { Heart, Mail, MessageCircle, MapPin } from 'lucide-react';

const EMAIL = 'hello@thecirclecreations.com';
const WHATSAPP_URL = 'https://wa.me/919148872139';

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier =
    typeof window !== 'undefined'
      ? encodeURIComponent(window.location.hostname)
      : 'the-circle-creations';

  return (
    <footer className="bg-brand-black border-t border-brand-white/10 text-brand-white">
      <div className="container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <img
              src="/assets/generated/logo-1.png"
              alt="The Circle Creations"
              className="h-16 w-auto object-contain brightness-0 invert"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <p className="text-sm text-brand-white/50 leading-relaxed max-w-xs">
              A Bangalore-based digital marketing agency crafting compelling brand stories and driving measurable growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-brand-white/60">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Services', id: 'services' },
                { label: 'About Us', id: 'about' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="hover:text-brand-gold transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-gold mb-5">
              Contact
            </h3>
            <ul className="space-y-4 text-sm text-brand-white/60">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-3 hover:text-brand-gold transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-brand-gold/60" />
                  <span>{EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-brand-gold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 mt-0.5 shrink-0 text-brand-gold/60" />
                  <span>+91 9148872139</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-gold/60" />
                <span>Bangalore, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-brand-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-brand-white/40">
          <p>© {currentYear} The Circle Creations. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with{' '}
            <Heart className="h-3 w-3 text-brand-gold fill-brand-gold mx-0.5" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-gold transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
