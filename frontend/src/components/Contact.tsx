import { Mail, MessageCircle, MapPin, ExternalLink } from 'lucide-react';

const EMAIL = 'hello@thecirclecreations.com';
const WHATSAPP_URL = 'https://wa.me/919148872139';

const contactItems = [
  {
    icon: Mail,
    label: 'Email Us',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    description: 'Drop us a line anytime',
    accent: 'bg-brand-gold/10 text-brand-gold',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 9148872139',
    href: WHATSAPP_URL,
    description: 'Chat with us on WhatsApp',
    accent: 'bg-brand-mint/30 text-brand-mint-dark',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bangalore, India',
    href: null,
    description: 'Find us in the Garden City',
    accent: 'bg-brand-gold/10 text-brand-gold',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-black text-brand-white">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16 space-y-3">
          <p className="font-script text-brand-gold text-xl">Say Hello</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-white">
            Get In Touch
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-4" />
          <p className="text-brand-white/60 max-w-md mx-auto text-base leading-relaxed mt-4">
            Ready to grow your brand? We'd love to hear from you. Reach out through any of the channels below.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {contactItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="group flex flex-col items-center text-center p-8 border border-brand-white/10 hover:border-brand-gold/50 bg-brand-white/5 hover:bg-brand-white/10 transition-all duration-300 rounded-none h-full">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-5 ${item.accent}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-xs uppercase tracking-widest text-brand-white/40 mb-2">
                  {item.label}
                </p>
                <p className="font-semibold text-brand-white text-base mb-1 group-hover:text-brand-gold transition-colors">
                  {item.value}
                </p>
                <p className="text-sm text-brand-white/50">{item.description}</p>
                {item.href && (
                  <ExternalLink className="w-4 h-4 text-brand-gold/50 group-hover:text-brand-gold mt-4 transition-colors" />
                )}
              </div>
            );

            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="block cursor-pointer"
              >
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>

        {/* CTA strip */}
        <div className="mt-16 text-center">
          <p className="text-brand-white/50 text-sm mb-4">
            Prefer email? Write to us directly at
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 text-brand-gold font-semibold text-lg hover:underline cursor-pointer"
          >
            {EMAIL}
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
