import { Link } from 'react-router-dom';
import { EVENT_DATA } from '../data/eventData';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="main-footer" className="border-t border-zinc-200 bg-zinc-50 text-zinc-700">
      <div className="site-container grid gap-12 py-14 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        {/* Brand */}
        <div>
          <Link to="/" id="footer-logo-link" className="inline-block">
            <img
              src="/logo.png"
              alt={`${EVENT_DATA.name} by ${EVENT_DATA.organizer}`}
              className="h-20 sm:h-24 w-auto object-contain"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-600">
            {EVENT_DATA.tagline} Organised by {EVENT_DATA.organizer}.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            Explore
          </p>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {EVENT_DATA.navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                id={`footer-link-${link.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="text-zinc-600 font-medium hover:text-zinc-950 transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            Contact
          </p>
          <div className="mt-4 space-y-3 text-sm">
            <a
              id="footer-email-link"
              href={`mailto:${EVENT_DATA.contact.email}`}
              className="flex items-center gap-3 text-zinc-600 hover:text-zinc-950 transition-colors duration-150"
            >
              <Mail className="w-4 h-4 text-zinc-950 shrink-0" />
              <span className="break-all">{EVENT_DATA.contact.email}</span>
            </a>
            <a
              id="footer-phone-link"
              href={`tel:${EVENT_DATA.contact.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-3 text-zinc-600 hover:text-zinc-950 transition-colors duration-150"
            >
              <Phone className="w-4 h-4 text-zinc-950 shrink-0" />
              <span>{EVENT_DATA.contact.phone}</span>
            </a>
            <div className="flex items-start gap-3 text-zinc-600">
              <MapPin className="w-4 h-4 text-zinc-950 shrink-0 mt-0.5" />
              <span>{EVENT_DATA.city}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Row */}
      <div className="border-t border-zinc-200">
        <div className="site-container flex flex-col gap-2 py-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {EVENT_DATA.organizer}. All rights reserved.</p>
          <p>{EVENT_DATA.name} &middot; {EVENT_DATA.date}</p>
        </div>
      </div>
    </footer>
  );
}
