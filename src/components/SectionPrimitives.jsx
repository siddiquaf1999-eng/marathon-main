import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

/** Architectural light-surface page header used across all inner routes. */
export function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section
      id="page-banner"
      className="border-b border-zinc-200 bg-zinc-50"
    >
      <div className="site-container pt-28 pb-12 sm:pt-32 sm:pb-16">
        {eyebrow && (
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
            <p className="eyebrow">{eyebrow}</p>
          </div>
        )}
        <h1 className="max-w-4xl font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-zinc-950 tracking-tight leading-[1.08]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-7 text-zinc-600">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

/** Bottom architectural contrast callout matching builduphvac.com rhythm (info/contact focus). */
export function ContactBand({
  id = 'bottom-callout',
  eyebrow = 'Stay Informed',
  heading = 'Want updates on the route, dates, or training sessions?',
  actionLabel = 'Reach 24x7 Fitness',
  actionTo = '/about-client#contact',
}) {
  return (
    <section id={id} className="brand-stripe bg-zinc-950 text-white">
      <div className="site-container flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between">
        <Reveal>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-yellow-400">
              {eyebrow}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-tight text-white">
              {heading}
            </h2>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <Link
            id={`${id}-action-btn`}
            to={actionTo}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-11 bg-yellow-400 text-zinc-950 hover:bg-white hover:text-zinc-950 font-semibold text-sm rounded-md transition-colors duration-200 shrink-0"
          >
            <span>{actionLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
