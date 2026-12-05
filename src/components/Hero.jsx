import { Link } from 'react-router-dom';
import { EVENT_DATA } from '../data/eventData';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero-section"
      className="relative min-h-[86svh] md:min-h-screen flex items-end md:items-center bg-black overflow-hidden"
    >
      {/* Full-Screen Background Image & Scrim Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/hero-marathon.jpg"
          alt="Women runners competing in Fitness Marathon"
          className="w-full h-full object-cover object-[56%_24%] md:object-[60%_28%] animate-hero-bg will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/95 md:hidden" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent md:from-black/70 md:via-transparent" />
      </div>

      {/* Left-Aligned Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 pt-28 pb-10 sm:pt-36 sm:pb-16 md:py-24">
        <div className="max-w-lg space-y-3.5 sm:space-y-4">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-yellow-400 animate-hero-fade">
            {EVENT_DATA.date} &middot; {EVENT_DATA.city.split(',')[0]} &middot; Women Exclusive
          </p>

          {/* Stacked Headline */}
          <h1 className="animate-hero-fade animation-delay-100 text-[2.65rem] sm:text-7xl lg:text-8xl font-black uppercase leading-none tracking-tight">
            <span className="block text-white">
              {EVENT_DATA.name.split(' ')[0]}
            </span>
            <span className="block text-yellow-400">
              {EVENT_DATA.name.split(' ').slice(1).join(' ')}
            </span>
          </h1>

          {/* Description */}
          <p className="text-white/75 md:text-white/70 text-sm sm:text-lg leading-relaxed animate-hero-fade animation-delay-200">
            Join hundreds of women across {EVENT_DATA.city.split(',')[0]} for a morning of
            movement, strength, and community. Built by {EVENT_DATA.organizer} to inspire
            active, healthy lifestyles.
          </p>

          {/* Informational Action Links */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-1 animate-hero-fade animation-delay-300">
            <Link
              id="hero-about-btn"
              to="/about"
              className="inline-flex items-center gap-2.5 px-7 sm:px-8 py-3 sm:py-3.5 bg-yellow-400 text-black hover:bg-black hover:text-yellow-400 border border-transparent hover:border-yellow-400 font-bold text-xs sm:text-sm uppercase tracking-widest transition-all duration-300 rounded-md cursor-pointer"
            >
              <span>Explore Marathon</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              id="hero-client-btn"
              to="/about-client"
              className="text-white/70 hover:text-yellow-400 text-sm font-medium transition-colors duration-200 cursor-pointer"
            >
              About 24x7 Fitness &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
