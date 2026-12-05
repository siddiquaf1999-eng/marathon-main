import Hero from '../components/Hero';
import Reveal from '../components/Reveal';
import { ContactBand } from '../components/SectionPrimitives';
import { Link } from 'react-router-dom';
import { EVENT_DATA } from '../data/eventData';
import { GALLERY_IMAGES } from '../data/galleryData';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredGallery = GALLERY_IMAGES.filter((item) => item.homeFeatured).slice(0, 6);

  return (
    <div>
      <Hero />

      {/* ── Section 1: Overview Split + 4 Architectural Hairline Pillars ─── */}
      <section id="overview-section" className="site-container py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">Who We Are</p>
            </div>
            <h2 className="max-w-lg font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.12]">
              An inclusive running initiative built around women&rsquo;s wellness.
            </h2>
          </Reveal>

          <Reveal delay={70}>
            <p className="max-w-2xl text-base sm:text-lg leading-8 text-zinc-600">
              Fitness Marathon 2026 brings Hyderabad&rsquo;s women together through structured
              distance running, morning fitness sessions, and supportive community momentum
              led by {EVENT_DATA.organizer}.
            </p>
            <Link
              id="home-overview-about-link"
              to="/about"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 border-b-2 border-yellow-400 pb-0.5 hover:text-zinc-700 transition-colors duration-150"
            >
              <span>Explore event overview</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200 md:grid-cols-2 lg:grid-cols-4">
            {EVENT_DATA.overviewPillars.map((pillar) => (
              <Link
                key={pillar.num}
                id={`home-pillar-${pillar.num}`}
                to="/about"
                className="group flex flex-col justify-between bg-white p-7 transition-colors duration-150 hover:bg-zinc-50"
              >
                <div>
                  <span className="text-xs font-bold tracking-wider text-zinc-400 block">
                    {pillar.num}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-zinc-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-zinc-600">{pillar.desc}</p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-950">
                  <span className="w-3 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── Section 2: 50/50 Editorial Photo & Course Support Band ──── */}
      <section id="experience-section" className="border-y border-zinc-200 bg-zinc-50">
        <div className="site-container grid lg:grid-cols-2 lg:items-stretch">
          <div className="relative min-h-80 lg:min-h-[480px]">
            <img
              src="/community-run.jpg"
              alt="Group of women running together on a sunlit avenue in Hyderabad"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center py-14 lg:px-14 lg:py-20">
            <Reveal>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
                <p className="eyebrow">Built For Real Strides</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.12]">
                Structured coordination from warm-up to finish line.
              </h2>
              <p className="mt-5 text-base leading-7 text-zinc-600">
                Every stage of the morning is planned around safety, clear route guidance, and
                practical athlete care, letting runners focus entirely on their own pace.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-zinc-200 pt-7 text-sm font-medium text-zinc-800">
                {[
                  'Guided Warm-Up',
                  'Hydration Stations',
                  'Medical First Aid',
                  'Women Route Marshals',
                  'Electronic Timing',
                  'Post-Run Recovery',
                ].map((item) => (
                  <p key={item} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </p>
                ))}
              </div>

              <Link
                id="home-experience-link"
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 border-b-2 border-yellow-400 pb-0.5 w-fit hover:text-zinc-700 transition-colors duration-150"
              >
                <span>View full marathon details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Section 3: Event Timeline & Key Figures ─────────────────── */}
      <section id="schedule-section" className="site-container py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">Race Day Calendar</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.12]">
              Morning schedule &amp; key figures.
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              Event date and venue are{' '}
              <strong className="font-semibold text-zinc-950">{EVENT_DATA.date}</strong> in{' '}
              {EVENT_DATA.city}. Exact venue details and category distances will be announced ahead
              of event morning.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200">
              {EVENT_DATA.stats.map((stat) => (
                <div key={stat.label} className="bg-white p-6 space-y-1">
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="block text-xs font-medium text-zinc-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="overflow-hidden rounded-md border border-zinc-200 bg-white divide-y divide-zinc-200">
              <div className="bg-zinc-50 px-6 py-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">
                  Tentative Morning Schedule
                </span>
                <span className="text-xs font-semibold text-zinc-950">{EVENT_DATA.date}</span>
              </div>
              {EVENT_DATA.schedule.map((slot) => (
                <div
                  key={slot.time}
                  className="px-6 py-5 flex items-center justify-between gap-6 transition-colors duration-150 hover:bg-zinc-50"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0" aria-hidden="true" />
                    <span className="text-sm sm:text-base font-semibold text-zinc-950">
                      {slot.event}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-black text-zinc-700 bg-zinc-100 border border-zinc-200 px-3 py-1 rounded-md shrink-0">
                    {slot.time}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Section 4: The Organiser Spotlight ──────────────────────── */}
      <section id="organiser-section" className="border-t border-zinc-200 bg-zinc-50">
        <div className="site-container py-16 sm:py-20 lg:py-24 grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">Organised By</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.12]">
              {EVENT_DATA.organizer}
            </h2>
            <p className="mt-5 text-base leading-7 text-zinc-600 max-w-xl">
              An all-women fitness facility operating 24 hours a day, 7 days a week, led by
              certified female trainers focused on strength training, conditioning, and daily
              active living across Hyderabad.
            </p>
            <Link
              id="home-client-link"
              to="/our-goals"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 border-b-2 border-yellow-400 pb-0.5 hover:text-zinc-700 transition-colors duration-150"
            >
              <span>Explore our goals &amp; 24x7 Fitness</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200">
              {[
                { label: 'Operating Hours', value: 'Open 24 Hours · 7 Days' },
                { label: 'Environment', value: '100% Female Exclusive' },
                { label: 'Coaching Staff', value: 'Certified Female Trainers' },
                { label: 'Location', value: EVENT_DATA.city },
              ].map((cell) => (
                <div key={cell.label} className="bg-white px-6 py-6 space-y-1.5">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400">
                    {cell.label}
                  </span>
                  <span className="block text-sm font-semibold text-zinc-950">{cell.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Section 5: Race & Community Gallery Preview ─────────────── */}
      <section id="gallery-section" className="border-t border-zinc-200 bg-white">
        <div className="site-container py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <Reveal>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
                <p className="eyebrow">Gallery Highlights</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.12]">
                Women marathon moments in stride.
              </h2>
            </Reveal>

            <Reveal delay={70}>
              <Link
                id="home-gallery-link"
                to="/gallery"
                className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 border-b-2 border-yellow-400 pb-0.5 w-fit hover:text-zinc-700 transition-colors duration-150 shrink-0"
              >
                <span>View full gallery ({GALLERY_IMAGES.length} photos)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={90}>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredGallery.map((item) => (
                <Link
                  key={item.id}
                  id={`home-gallery-card-${item.id}`}
                  to="/gallery"
                  className="group block border border-zinc-200 rounded-md bg-white overflow-hidden transition-colors duration-150 hover:border-zinc-950"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className={`w-full h-full object-cover ${item.objectPos} transition-transform duration-500 group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className="px-4 py-3 border-t border-zinc-200 flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-zinc-950 truncate">
                      {item.title}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 shrink-0">
                      {item.category}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ContactBand
        id="home-callout"
        eyebrow="Event Enquiries"
        heading="Questions about Fitness Marathon 2026 or community training?"
        actionLabel="Contact Our Team"
        actionTo="/our-goals#contact"
      />
    </div>
  );
}
