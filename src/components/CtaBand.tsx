import { Link } from 'react-router-dom';
import { ArrowRight, Heart, HandHeart } from 'lucide-react';

interface CtaBandProps {
  title?: string;
  description?: string;
}

export function CtaBand({
  title = 'Stand beside children and families building a self-reliant tomorrow.',
  description = 'Whether through an individual contribution, a corporate CSR partnership, or weekend volunteering, your involvement strengthens community-led care.',
}: CtaBandProps) {
  return (
    <section className="border-y border-[#E2DDD2] bg-[#1E4D3B] py-14 text-[#FAF8F4] sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#E8B85C]">
            Join the Mission
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/80 sm:text-base">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/donate"
            className="inline-flex items-center gap-2 rounded-md bg-[#C2592B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A2471F] transition-colors"
          >
            <Heart className="h-4 w-4" />
            <span>Donate Now (Preview)</span>
          </Link>
          <Link
            to="/volunteer"
            className="inline-flex items-center gap-2 rounded-md border border-[#FAF8F4]/30 bg-[#FAF8F4]/10 px-5 py-3 text-sm font-semibold text-white hover:bg-[#FAF8F4]/20 transition-colors"
          >
            <HandHeart className="h-4 w-4" />
            <span>Volunteer With Us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
