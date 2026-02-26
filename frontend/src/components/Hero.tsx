import { Button } from '@/components/ui/button';

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-brand-black"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-banner.dim_1440x600.png"
          alt="Digital Marketing"
          className="w-full h-full object-cover opacity-30"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent" />
      </div>

      {/* Decorative circle */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-brand-gold/20 opacity-40 hidden lg:block" />
      <div className="absolute right-16 top-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full border border-brand-mint/20 opacity-30 hidden lg:block" />

      <div className="container relative z-10 py-24">
        <div className="max-w-2xl space-y-6">
          {/* Script accent */}
          <p className="font-script text-brand-gold text-2xl md:text-3xl">
            Welcome to
          </p>

          <h1 className="font-display text-5xl md:text-7xl font-bold text-brand-white leading-tight">
            The Circle{' '}
            <span className="text-brand-gold">Creations</span>
          </h1>

          <p className="text-lg md:text-xl text-brand-white/70 leading-relaxed font-sans font-light max-w-xl">
            We craft compelling digital experiences that elevate your brand, grow your audience, and drive real results — from content to code.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button
              size="lg"
              onClick={() => scrollTo('services')}
              className="bg-brand-gold text-brand-black hover:bg-brand-gold/80 font-semibold tracking-wide text-sm px-8 py-6 rounded-none shadow-gold"
            >
              Explore Services
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo('contact')}
              className="border-brand-white/40 text-brand-white hover:bg-brand-white/10 hover:border-brand-white font-semibold tracking-wide text-sm px-8 py-6 rounded-none"
            >
              Contact Us
            </Button>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-8 pt-8 border-t border-brand-white/10">
            {[
              { value: '50+', label: 'Happy Clients' },
              { value: '100+', label: 'Projects Done' },
              { value: '3+', label: 'Years Experience' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-brand-gold">{stat.value}</p>
                <p className="text-xs text-brand-white/50 uppercase tracking-widest mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
