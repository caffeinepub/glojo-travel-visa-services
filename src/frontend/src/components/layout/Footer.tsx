import { Link } from "@tanstack/react-router";
import {
  Award,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = window.location.hostname;

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center">
                <Award size={20} className="text-gold" />
              </div>
              <div>
                <span className="text-2xl font-bold tracking-wider">GLOJO</span>
                <div className="text-xs text-gray-400 tracking-widest -mt-1">
                  TRAVEL & VISA
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Your trusted global partner for travel packages, transport
              solutions, passport services, and visa assistance. IATA accredited
              and globally recognized.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/30 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={14} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/30 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={14} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/30 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold/30 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gold font-semibold tracking-widest text-xs mb-4 uppercase">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                { label: "Travel Packages", href: "/travel-packages" },
                { label: "Transport Bookings", href: "/transport" },
                { label: "Passport Services", href: "/passport" },
                { label: "Visa Assistance", href: "/visa" },
                { label: "Corporate Travel", href: "/corporate" },
                { label: "Book Now", href: "/book" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="hover:text-gold transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-semibold tracking-widest text-xs mb-4 uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {[
                { label: "About GLOJO", href: "/" },
                { label: "My Bookings", href: "/my-bookings" },
                { label: "Blog & Travel Tips", href: "/" },
                { label: "Careers", href: "/" },
                { label: "Privacy Policy", href: "/" },
                { label: "Terms & Conditions", href: "/" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="hover:text-gold transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-semibold tracking-widest text-xs mb-4 uppercase">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <span>Suite 1200, One Business Tower, Dubai, UAE</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-gold flex-shrink-0" />
                <a
                  href="tel:+97140001234"
                  className="hover:text-gold transition-colors"
                >
                  +971 4 000 1234
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-gold flex-shrink-0" />
                <a
                  href="mailto:info@glojo.travel"
                  className="hover:text-gold transition-colors"
                >
                  info@glojo.travel
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <div className="inline-block bg-gold/10 border border-gold/30 rounded px-3 py-1.5">
                <p className="text-gold text-xs font-semibold tracking-wider">
                  IATA ACCREDITED
                </p>
                <p className="text-gray-400 text-xs">
                  Agency Code: IATA-2024-GL
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-xs">
            &copy; {year} GLOJO Travel & Visa Services. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
