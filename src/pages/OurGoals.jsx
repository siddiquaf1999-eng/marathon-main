import { PageHeader, ContactBand } from '../components/SectionPrimitives';
import Reveal from '../components/Reveal';
import { EVENT_DATA } from '../data/eventData';
import { Phone, Mail, MessageSquare } from 'lucide-react';

export default function OurGoals() {
  const inspirationPillars = [
    {
      num: '01',
      title: 'Why It Started',
      heading: 'A safe space built around women’s real schedules.',
      body: 'Many women delay fitness because gyms feel crowded, intimidating, or closed when family and work hours end. 24x7 Female Exclusive Fitness Centre was created so every woman can train comfortably on her own schedule.',
    },
    {
      num: '02',
      title: 'What Inspires Us',
      heading: 'Strength, heart health, and lifelong confidence.',
      body: 'We are inspired by everyday women choosing consistency over shortcuts: first-time joggers taking on their first 3 KM, working mothers lifting safely, and senior women building lifelong stamina.',
    },
    {
      num: '03',
      title: 'How We Do It',
      heading: 'Female-led coaching on the floor and on the road.',
      body: 'Inside the studio we combine strength training, conditioning, and group mobility 24 hours a day. Outdoors, Fitness Marathon 2026 turns daily habits into one shared city milestone across Hyderabad.',
    },
  ];

  const facilities = [
    {
      num: '01',
      title: 'Strength & Conditioning Zone',
      body: 'Free weights, cable stations, and progressive resistance racks organised in an uncluttered floor layout.',
    },
    {
      num: '02',
      title: 'Endurance & Cardio Floor',
      body: 'Modern treadmills, rowers, and spin cycles supporting steady marathon stamina and speed intervals.',
    },
    {
      num: '03',
      title: 'Group Fitness Studio',
      body: 'Scheduled Zumba, HIIT, core mobility, and recovery yoga classes coached live by female trainers.',
    },
    {
      num: '04',
      title: '24x7 Flexible Access',
      body: 'Open continuously round the clock so working professionals, students, and mothers can train any hour.',
    },
    {
      num: '05',
      title: 'Verified Women-Only Safety',
      body: 'Controlled studio entry, full-time female coaching staff, and thoughtfully maintained changing facilities.',
    },
    {
      num: '06',
      title: 'Outdoor Community Runs',
      body: 'City running meetups, morning warm-ups, and flagship community initiatives like Fitness Marathon 2026.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Our Goals & Story"
        title="Why We Move & Inspire"
        subtitle={`How ${EVENT_DATA.organizer} turns everyday strength into a welcoming community movement for women across ${EVENT_DATA.city}.`}
      />

      {/* ── Who We Are & Studio Photo ────────────────────────────── */}
      <section id="story-section" className="bg-white border-b border-zinc-200">
        <div className="site-container py-16 sm:py-20 grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">About Our Studio</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-[1.12]">
              {EVENT_DATA.organizer}
            </h2>
            <p className="mt-5 text-base leading-7 text-zinc-600">
              {EVENT_DATA.organizer} was founded with one simple conviction: every woman deserves a
              secure, supportive training environment without timetable barriers or hesitation.
            </p>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              From pre-dawn marathon conditioning to late-night strength workouts, every session
              is guided by qualified female coaches who build practical endurance, confidence, and
              lasting community habits.
            </p>

            <div className="mt-8 space-y-4 border-t border-zinc-200 pt-7">
              {[
                {
                  title: '100% Female Staff & Membership',
                  desc: 'Coaches, coordinators, and training floor members are exclusively women.',
                },
                {
                  title: 'Round-The-Clock Operations',
                  desc: 'Open 24 hours a day, 7 days a week across shifts, college hours, and family routines.',
                },
              ].map((pillar) => (
                <div key={pillar.title} className="border-l-4 border-yellow-400 pl-4 py-0.5">
                  <h3 className="text-sm font-bold text-zinc-950">{pillar.title}</h3>
                  <p className="text-sm text-zinc-600 mt-0.5">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <img
              src="/fitness-studio.jpg"
              alt="24x7 Female Exclusive Fitness Centre training floor"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-md border border-zinc-200 object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* ── Inspiration, Why & Core Goals ────────────────────────── */}
      <section id="goals-section" className="bg-zinc-50 border-b border-zinc-200">
        <div className="site-container py-16 sm:py-20">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">Vision &amp; Purpose</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-tight max-w-2xl">
              What inspires us, why we built it, and how we help women thrive.
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200 lg:grid-cols-3">
              {inspirationPillars.map((item) => (
                <div key={item.num} className="bg-white p-7 sm:p-8 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider text-zinc-400">
                      {item.num}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-yellow-600">
                      {item.title}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-zinc-950 leading-snug">
                    {item.heading}
                  </h3>
                  <p className="text-sm leading-6 text-zinc-600">{item.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── How We Do It: Facilities & Coaching Programmes ───────── */}
      <section id="facilities-section" className="bg-white border-b border-zinc-200">
        <div className="site-container py-16 sm:py-20">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">How We Do It</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-tight max-w-xl">
              Structured facilities &amp; coaching programmes.
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200 md:grid-cols-2 lg:grid-cols-3">
              {facilities.map((item) => (
                <div key={item.num} className="bg-white p-7 space-y-2.5">
                  <span className="text-xs font-bold tracking-wider text-zinc-400 block">
                    {item.num}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-zinc-950">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-6 text-zinc-600">{item.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Contact & Visit Section ──────────────────────────────── */}
      <section id="contact" className="bg-zinc-50 scroll-mt-20">
        <div className="site-container py-16 sm:py-20 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-5 h-0.5 bg-yellow-400 inline-block" aria-hidden="true" />
              <p className="eyebrow">Reach Out</p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight leading-tight">
              Contact &amp; enquiries.
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600">
              Speak directly with our team regarding studio membership, coaching programmes, or
              Fitness Marathon 2026 updates in {EVENT_DATA.city}.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                id="goals-whatsapp-btn"
                href={`https://wa.me/${EVENT_DATA.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 min-h-11 bg-yellow-400 text-zinc-950 hover:bg-zinc-950 hover:text-white font-semibold text-sm rounded-md transition-colors duration-200"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                id="client-phone-btn"
                href={`tel:${EVENT_DATA.contact.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center gap-2 px-5 min-h-11 bg-white text-zinc-950 border border-zinc-300 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 font-semibold text-sm rounded-md transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                <span>Call {EVENT_DATA.contact.phone}</span>
              </a>
              <a
                id="client-email-btn"
                href={`mailto:${EVENT_DATA.contact.email}`}
                className="inline-flex items-center gap-2 px-5 min-h-11 bg-white text-zinc-950 border border-zinc-300 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 font-semibold text-sm rounded-md transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid sm:grid-cols-2 gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200">
              {[
                { label: 'Phone / WhatsApp', value: EVENT_DATA.contact.phone },
                { label: 'Email', value: EVENT_DATA.contact.email },
                { label: 'City', value: EVENT_DATA.city },
                { label: 'Operating Hours', value: 'Open 24 Hours · 7 Days' },
                { label: 'Facility Access', value: 'Women Only' },
                { label: 'Coaching', value: 'Certified Female Trainers' },
              ].map((cell) => (
                <div key={cell.label} className="bg-white px-6 py-6 space-y-1.5">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400">
                    {cell.label}
                  </span>
                  <span className="block text-sm font-semibold text-zinc-950 break-all">
                    {cell.value}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ContactBand
        id="client-callout"
        eyebrow="2026 Initiative"
        heading="Explore full schedule and route plans for Fitness Marathon 2026."
        actionLabel="View Marathon Info"
        actionTo="/about"
      />
    </div>
  );
}
