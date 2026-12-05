import Reveal from '../components/Reveal';
import { PageHeader, ContactBand } from '../components/SectionPrimitives';
import { EVENT_DATA } from '../data/eventData';

function TermsSection({ id, number, title, children }) {
  return (
    <Reveal>
      <div id={id} className="grid gap-4 lg:grid-cols-[0.35fr_0.65fr] border-b border-zinc-200 py-8 last:border-b-0">
        <div>
          <span className="text-xs font-bold tracking-wider text-zinc-400 block mb-1">{number}</span>
          <h2 className="font-display text-lg font-semibold text-zinc-950">{title}</h2>
        </div>
        <div className="space-y-3 text-sm sm:text-base text-zinc-600 leading-7">{children}</div>
      </div>
    </Reveal>
  );
}

export default function Terms() {
  return (
    <div>
      <PageHeader
        eyebrow={EVENT_DATA.name}
        title="Terms & Conditions"
        subtitle="General participation standards, safety guidelines, and informational notices for the Fitness Marathon 2026 community event."
      />

      <section id="terms-content" className="bg-white">
        <div className="site-container py-14 sm:py-20">
          <Reveal>
            <div className="max-w-4xl border-l-4 border-yellow-400 bg-zinc-50 px-6 py-5 mb-12 text-sm sm:text-base text-zinc-600 leading-7">
              These guidelines apply to general information published for Fitness Marathon 2026,
              organised by <strong className="text-zinc-950">{EVENT_DATA.organizer}</strong> in{' '}
              <strong className="text-zinc-950">{EVENT_DATA.city}</strong> (Date &amp; Venue:{' '}
              <strong className="text-zinc-950">{EVENT_DATA.date}</strong>). Specific event-day
              briefings and category notices will be issued directly by the organiser ahead of the run.
            </div>
          </Reveal>

          <div className="max-w-4xl">
            <TermsSection id="informational-notice" number="01" title="Informational Purpose">
              <p>
                This website serves as an official information resource for Fitness Marathon 2026
                and {EVENT_DATA.organizer}. Published schedules, route outlines, and venue details
                are provided for community guidance and may be refined in coordination with civic
                and safety authorities prior to event day.
              </p>
            </TermsSection>

            <TermsSection id="eligibility" number="02" title="Eligibility & Participation">
              <p>
                Fitness Marathon 2026 is a women-exclusive community running and wellness initiative.
                Adult female participants (18 years and older) may take part independently, while
                participants aged 16-17 require written guardian consent.
              </p>
              <p>
                Participants are advised to carry valid government-issued photo identification at
                designated event checkpoints and morning assembly areas.
              </p>
            </TermsSection>

            <TermsSection id="health-medical" number="03" title="Health & Fitness Advisory">
              <p>
                Distance running and outdoor endurance activity involve physical exertion.
                Participants should evaluate their personal fitness readiness before taking part
                and consult a qualified medical professional if they have pre-existing cardiovascular,
                orthopaedic, or respiratory conditions.
              </p>
              <p>
                First-aid teams, hydration stations, and standby medical personnel are stationed
                across the course; however, overall medical responsibility rests with each individual.
              </p>
            </TermsSection>

            <TermsSection id="safety-conduct" number="04" title="Course Etiquette & Conduct">
              <ul className="space-y-2.5">
                {[
                  'Follow route signage, pace marshals, and instructions from trained volunteers at all times.',
                  'Maintain respectful, supportive conduct toward fellow runners, instructors, and support staff.',
                  'Motorised or wheeled vehicles, cycles, and skates are not permitted on the running course.',
                  'Keep the city clean by disposing of cups and wrappers strictly at station waste bins.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </TermsSection>

            <TermsSection id="photography" number="05" title="Photography & Event Media">
              <p>
                Community runs and stage sessions may be documented through photographs and video
                by the organising team for editorial, archival, and awareness purposes promoting
                women&rsquo;s fitness in Hyderabad.
              </p>
              <p>
                If you prefer not to appear in close-up promotional imagery, please inform an
                on-site event coordinator before assembly begins.
              </p>
            </TermsSection>

            <TermsSection id="liability" number="06" title="Assumption of Risk">
              <p>
                Participation in outdoor group runs and event warm-up activities is voluntary and
                undertaken at the participant&rsquo;s own responsibility. {EVENT_DATA.organizer},
                its instructors, route volunteers, and partners shall not be held liable for personal
                injury, lost belongings, or indirect loss sustained during transit or event attendance,
                except where required by applicable law.
              </p>
            </TermsSection>

            <TermsSection id="updates" number="07" title="Schedule & Policy Updates">
              <p>
                {EVENT_DATA.organizer} reserves the right to adjust race-day timings, venue boundaries,
                route layouts, or these informational terms whenever safety, weather, or logistical
                conditions require it. Updated notices will be reflected directly on this website.
              </p>
            </TermsSection>

            <TermsSection id="contact-terms" number="08" title="Enquiries & Clarifications">
              <p>
                Questions regarding event guidelines or community fitness sessions may be directed to{' '}
                <a
                  id="terms-email-link"
                  href={`mailto:${EVENT_DATA.contact.email}`}
                  className="font-semibold text-zinc-950 underline decoration-yellow-400 decoration-2 underline-offset-4 hover:text-zinc-700"
                >
                  {EVENT_DATA.contact.email}
                </a>{' '}
                or by phone at{' '}
                <a
                  id="terms-phone-link"
                  href={`tel:${EVENT_DATA.contact.phone.replace(/\s/g, '')}`}
                  className="font-semibold text-zinc-950 underline decoration-yellow-400 decoration-2 underline-offset-4 hover:text-zinc-700"
                >
                  {EVENT_DATA.contact.phone}
                </a>
                .
              </p>
            </TermsSection>
          </div>
        </div>
      </section>

      <ContactBand
        id="terms-callout"
        eyebrow="Need Clarification?"
        heading="Reach out directly to 24x7 Female Exclusive Fitness Centre."
        actionLabel="Contact Our Team"
        actionTo="/our-goals#contact"
      />
    </div>
  );
}
