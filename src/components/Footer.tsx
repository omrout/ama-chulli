import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D9A441]/25 bg-[#29251F] text-[#FFF6E9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#A8492D] text-[#FFF6E9]">
                <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path
                    d="M9 22c0 4.97 4.03 8.5 9 8.5s9-3.53 9-8.5v-3H9v3z"
                    fill="currentColor"
                  />
                  <path d="M7.5 17.5h21a2 2 0 0 0-2-2h-17a2 2 0 0 0-2 2z" fill="#D9A441" />
                  <path
                    d="M14.5 12c0-2 1.8-3 1.8-5M19 12c0-2 1.8-3 1.8-5M23 12c0-1.6 1.2-2.5 1.2-4"
                    stroke="#FFF6E9"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#FFF6E9]">
                  {BUSINESS_CONFIG.brand.name}
                </h2>
                <p className="font-odia text-base font-semibold text-[#D9A441]">
                  {BUSINESS_CONFIG.brand.odiaName}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#FFF6E9]/75">
              {BUSINESS_CONFIG.brand.shortDescription}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to="/checkout"
                className="inline-flex items-center gap-2 rounded-lg bg-[#526B42] px-4 py-2 text-xs font-semibold text-[#FFF6E9] transition hover:bg-[#526B42]/90"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </Link>
              <Link
                to="/contact"
                aria-label={`Instagram ${BUSINESS_CONFIG.contact.instagramHandle} (Placeholder)`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFF6E9]/20 px-3.5 py-2 text-xs font-semibold text-[#FFF6E9]/90 transition hover:border-[#D9A441] hover:text-[#D9A441]"
              >
                <Instagram className="h-4 w-4" />
                {BUSINESS_CONFIG.contact.instagramHandle}
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-[#D9A441] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFF6E9]/80">
              <li>
                <Link to="/" className="transition hover:text-[#D9A441]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="transition hover:text-[#D9A441]">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#D9A441]">
                  Our Story (About Us)
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#D9A441]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition hover:text-[#D9A441]">
                  Cart / Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-[#D9A441] uppercase">
              Menu Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FFF6E9]/80">
              <li>
                <Link to="/menu?filter=all" className="transition hover:text-[#D9A441]">
                  All Dishes
                </Link>
              </li>
              <li>
                <Link to="/menu?filter=non-veg" className="transition hover:text-[#D9A441]">
                  Non-Veg Curries
                </Link>
              </li>
              <li>
                <Link to="/menu?filter=veg" className="transition hover:text-[#D9A441]">
                  Veg Classics
                </Link>
              </li>
              <li>
                <Link to="/menu?filter=pitha" className="transition hover:text-[#D9A441]">
                  Traditional Pithas
                </Link>
              </li>
              <li>
                <Link to="/menu?filter=beverages" className="transition hover:text-[#D9A441]">
                  Traditional Beverages
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold tracking-wider text-[#D9A441] uppercase">
              Kitchen & Ordering Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FFF6E9]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C76B35]" />
                <span>{BUSINESS_CONFIG.contact.kitchenAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C76B35]" />
                <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C76B35]" />
                <span>{BUSINESS_CONFIG.contact.email}</span>
              </li>
            </ul>
            <p className="mt-3 text-xs text-[#FFF6E9]/60">
              {BUSINESS_CONFIG.contact.operatingHours}
            </p>
          </div>
        </div>

        {/* Bottom Legal & Tagline Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FFF6E9]/10 pt-7 text-xs text-[#FFF6E9]/70 md:flex-row">
          <p className="font-odia text-sm font-semibold text-[#D9A441]">
            {BUSINESS_CONFIG.brand.footerTagline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link to="/privacy-policy" className="transition hover:text-[#FFF6E9]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-[#FFF6E9]">
              Terms & Conditions
            </Link>
            <Link to="/refund-policy" className="transition hover:text-[#FFF6E9]">
              Refund & Cancellation Policy
            </Link>
          </div>

          <p>© {currentYear} AMA CHULLI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
