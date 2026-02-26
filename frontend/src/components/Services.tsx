import { FileText, Globe, Share2, Mail, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: FileText,
    title: 'Content Marketing',
    description:
      'We create compelling, SEO-optimised content that tells your brand story, builds authority, and attracts the right audience to grow your business organically.',
    image: '/assets/generated/service-content.dim_200x200.png',
    accent: 'bg-brand-gold/10 text-brand-gold',
  },
  {
    icon: Globe,
    title: 'Website Designing',
    description:
      'From sleek landing pages to full-scale websites, we design and develop beautiful, fast, and conversion-focused digital experiences tailored to your brand.',
    image: '/assets/generated/service-web.dim_200x200.png',
    accent: 'bg-brand-mint/30 text-brand-mint-dark',
  },
  {
    icon: Share2,
    title: 'Social Media Handling',
    description:
      'We manage your social presence end-to-end — strategy, content creation, scheduling, and community engagement — so your brand stays relevant and visible.',
    image: '/assets/generated/service-social.dim_200x200.png',
    accent: 'bg-brand-gold/10 text-brand-gold',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description:
      'Targeted email campaigns that nurture leads, retain customers, and drive conversions. We craft every message to resonate with your audience and inspire action.',
    image: '/assets/generated/service-email.dim_200x200.png',
    accent: 'bg-brand-mint/30 text-brand-mint-dark',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16 space-y-3">
          <p className="font-script text-brand-gold text-xl">What We Do</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Our Services
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-4" />
          <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed mt-4">
            Comprehensive digital marketing solutions designed to amplify your brand and accelerate growth.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group relative bg-card border border-border rounded-none p-8 flex flex-col gap-5 hover:shadow-gold hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-brand-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                {/* Icon */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${service.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Service image */}
                <div className="w-full aspect-square overflow-hidden rounded-sm bg-muted">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground">
                  {service.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {service.description}
                </p>

                <div className="flex items-center gap-2 text-brand-gold text-sm font-semibold group-hover:gap-3 transition-all">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
