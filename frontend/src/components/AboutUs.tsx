import { CheckCircle2 } from 'lucide-react';

const highlights = [
  'Data-driven strategies tailored to your brand goals',
  'Creative storytelling that connects with your audience',
  'Transparent reporting and measurable results',
  'Dedicated team committed to your growth',
];

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-16 space-y-3">
          <p className="font-script text-brand-gold text-xl">Our Story</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            About Us
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-4" />
        </div>

        {/* Agency bio + founder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text */}
          <div className="space-y-6">
            <h3 className="font-display text-3xl font-semibold text-foreground leading-snug">
              We Help Brands Grow in the Digital World
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              The Circle Creations is a Bangalore-based digital marketing agency passionate about helping businesses build a powerful online presence. We combine creativity with strategy to deliver campaigns that truly resonate — from crafting engaging content to designing stunning websites and managing social media channels.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We believe every brand has a unique story worth telling. Our mission is to bring that story to life across every digital touchpoint, turning audiences into loyal communities and clicks into customers.
            </p>

            <ul className="space-y-3 pt-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                  <CheckCircle2 className="w-5 h-5 text-brand-mint-dark shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Founder card */}
          <div className="flex flex-col items-center text-center bg-card border border-border rounded-none p-10 shadow-soft relative overflow-hidden">
            {/* Decorative mint bg */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-mint" />

            {/* Founder avatar */}
            <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-brand-gold/30 shadow-gold mb-6">
              <img
                src="/assets/generated/founder-avatar.dim_400x400.png"
                alt="Priyanka Swapnar"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback initials avatar
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    e.currentTarget.style.display = 'none';
                    parent.classList.add('bg-brand-mint', 'flex', 'items-center', 'justify-center');
                    const span = document.createElement('span');
                    span.textContent = 'PS';
                    span.className = 'text-3xl font-display font-bold text-brand-mint-dark';
                    parent.appendChild(span);
                  }
                }}
              />
            </div>

            <p className="font-script text-brand-gold text-lg mb-1">Founder</p>
            <h3 className="font-display text-2xl font-bold text-foreground mb-1">
              Priyanka Swapnar
            </h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest mb-5">
              Founder & Creative Director
            </p>

            <div className="w-10 h-0.5 bg-brand-gold mb-5" />

            <p className="text-sm text-muted-foreground leading-relaxed italic">
              "Every brand deserves a voice that stands out. At The Circle Creations, we make sure yours is heard loud and clear in the digital space."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
