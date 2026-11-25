import Reveal from '../components/Reveal';
import { PageHeader, ContactBand } from '../components/SectionPrimitives';
import { EVENT_DATA } from '../data/eventData';

export default function AboutMarathon() {
  const faqs = [
    {
      q: 'Who can participate in Fitness Marathon 2026?',
      a: 'The marathon is dedicated exclusively to women of varied ages and fitness levels. Beginners, casual joggers, and experienced distance runners are equally welcome.',
    },
    {
      q: 'When will race distances and route maps be published?',
      a: 'Distance categories, official route maps, and exact venue gates are being finalised with local civic teams and will be shared ahead of event day.',
    },
    {
      q: 'What support is available along the running route?',
      a: 'The route includes scheduled hydration and electrolyte checkpoints, route marshals at turns, and dedicated medical first-aid standby coverage.',
    },
    {
      q: 'How can beginners prepare ahead of December?',
      a: '24x7 Female Exclusive Fitness Centre runs regular strength, conditioning, and mobility sessions tailored to help first-time runners build stamina safely.',
    },
    {
      q: 'Where can we verify official schedule updates?',
      a: `All official event updates are posted here or clarified directly by emailing ${EVENT_DATA.contact.email}.`,
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={EVENT_DATA.name}
        title="About the Marathon"
        subtitle="Built to encourage active living, endurance, and collective confidence among Hyderabad's women through a structured community road run."
      />

      {/* ── Vision & Mission ─────────────────────────────────────── */}
      <section id="vision-section" className="bg-white border-b border-zinc-200">
        <div className="site-container py-16 sm:py-20 grid lg:grid-cols-2 gap-12 lg:gap-20">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">Our Vision</p>
            </div>
            <h2 className="font-display text-3xl font-bold text-zinc-950 tracking-tight leading-tight">
              Making movement an everyday habit.
            </h2>
            <p className="mt-5 text-base leading-7 text-zinc-600">
              Fitness Marathon 2026 is more than a single morning run. It exists to give women
              across the city a welcoming starting line — building lasting habits around heart
              health, physical strength, and outdoor community activity.
            </p>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              Organised by {EVENT_DATA.organizer}, the event unites seasoned athletes, gym members,
              homemakers, students, and working professionals on one shared morning calendar.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">Our Mission</p>
            </div>
            <h2 className="font-display text-3xl font-bold text-zinc-950 tracking-tight leading-tight">
              Supportive, safe, and welcoming.
            </h2>
            <ul className="mt-6 space-y-4">
              {[
                'Encourage consistent outdoor fitness and cardiovascular strength among women.',
                'Deliver a safe, well-marshalled city course suited to every comfortable pace.',
                'Connect neighbourhood runners with structured community training support.',
                'Honour every finisher with commemorative medals and event recognition.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-zinc-600 leading-6">
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Event Highlights / Kit & Care (Numbered Grid) ────────── */}
      <section id="highlights-section" className="bg-zinc-50 border-b border-zinc-200">
        <div className="site-container py-16 sm:py-20">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">Participant Experience</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-tight max-w-2xl">
              Course support and finisher provisions.
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200 md:grid-cols-2 lg:grid-cols-3">
              {EVENT_DATA.perks.map((perk) => (
                <div key={perk.num} className="bg-white p-7 space-y-2.5">
                  <span className="text-xs font-bold tracking-wider text-zinc-400 block">
                    {perk.num}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-zinc-950">
                    {perk.title}
                  </h3>
                  <p className="text-sm leading-6 text-zinc-600">{perk.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Official Event Summary Table ─────────────────────────── */}
      <section id="event-summary-section" className="bg-white border-b border-zinc-200">
        <div className="site-container py-16 sm:py-20">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">At A Glance</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-tight mb-10">
              Event Fact Sheet
            </h2>
          </Reveal>

          <Reveal delay={60}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200">
              {[
                { label: 'Event Name', value: `${EVENT_DATA.name} 2026` },
                { label: 'Host Organiser', value: EVENT_DATA.organizer },
                { label: 'Event Date', value: EVENT_DATA.date },
                { label: 'Start Window', value: EVENT_DATA.time },
                { label: 'Venue', value: EVENT_DATA.venue },
                { label: 'City', value: EVENT_DATA.city },
                { label: 'Eligibility', value: 'Women Only' },
                { label: 'Categories', value: EVENT_DATA.categories },
              ].map((item) => (
                <div key={item.label} className="bg-white px-6 py-6 space-y-1.5">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400">
                    {item.label}
                  </span>
                  <span className="block text-sm font-semibold text-zinc-950">{item.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Informational FAQs ───────────────────────────────────── */}
      <section id="faq-section" className="bg-zinc-50">
        <div className="site-container py-16 sm:py-20">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">Common Questions</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-tight mb-8">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="max-w-4xl border-t border-zinc-200">
            {faqs.map((faq) => (
              <Reveal key={faq.q}>
                <div className="grid gap-4 lg:grid-cols-[0.42fr_0.58fr] border-b border-zinc-200 py-7">
                  <h3 className="font-display text-base font-semibold text-zinc-950">
                    {faq.q}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-7">{faq.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        id="about-callout"
        eyebrow="Connect With Organisers"
        heading="Need guidance on preparing or joining community runs?"
        actionLabel="Contact 24x7 Fitness"
        actionTo="/about-client#contact"
      />
    </div>
  );
}
