import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { Award, Globe, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import { useIsAdmin } from "../../hooks/useQueries";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "TRAVEL PACKAGES", href: "/travel-packages" },
  { label: "TRANSPORT", href: "/transport" },
  { label: "PASSPORT SERVICES", href: "/passport" },
  { label: "VISA ASSISTANCE", href: "/visa" },
  { label: "CORPORATE", href: "/corporate" },
  { label: "CONTACT", href: "/contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  const { login, clear, identity, isLoggingIn } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Utility Bar */}
      <div className="bg-navy text-white py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-gray-300">
            <span className="flex items-center gap-1">
              <Globe size={12} /> Global Travel & Visa Services
            </span>
            <span className="hidden sm:block">IATA Accredited Agency</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-gray-300 hover:text-gold transition-colors"
              data-ocid="header.search_input"
              aria-label="Search"
            >
              <Search size={14} />
            </button>
            {identity ? (
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="text-xs text-gold hover:text-gold-light transition-colors font-medium"
                    data-ocid="header.admin_link"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  to="/my-bookings"
                  className="text-xs text-gray-300 hover:text-white transition-colors"
                  data-ocid="header.bookings_link"
                >
                  My Bookings
                </Link>
                <button
                  type="button"
                  onClick={clear}
                  className="text-xs text-gray-300 hover:text-white transition-colors"
                  data-ocid="header.logout_button"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={login}
                disabled={isLoggingIn}
                className="text-xs text-gray-300 hover:text-white transition-colors flex items-center gap-1"
                data-ocid="header.login_button"
              >
                Account Login
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Primary Navigation */}
      <div className="bg-white shadow-navy border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0"
            data-ocid="header.home_link"
          >
            <div className="w-10 h-10 bg-navy rounded-full flex items-center justify-center">
              <Award size={20} className="text-gold" />
            </div>
            <div>
              <span className="text-2xl font-bold text-navy tracking-wider">
                GLOJO
              </span>
              <div className="text-xs text-body-gray tracking-widest -mt-1 hidden sm:block">
                TRAVEL & VISA
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-xs font-semibold tracking-widest px-3 py-2 rounded transition-colors ${
                  isActive(link.href)
                    ? "text-gold border-b-2 border-gold"
                    : "text-navy hover:text-gold"
                }`}
                data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Menu */}
          <div className="flex items-center gap-3">
            <Link to="/book" data-ocid="header.book_now_button">
              <Button className="bg-gold hover:bg-gold-light text-navy font-bold tracking-widest text-xs px-5 py-2 rounded-sm hidden sm:flex">
                BOOK NOW
              </Button>
            </Link>
            <button
              type="button"
              className="xl:hidden text-navy"
              onClick={() => setMenuOpen(!menuOpen)}
              data-ocid="header.mobile_menu_button"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden overflow-hidden bg-white border-t border-gray-100"
            >
              <nav className="px-4 py-3 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`text-sm font-semibold tracking-wider py-2.5 px-3 rounded transition-colors ${
                      isActive(link.href)
                        ? "text-gold bg-navy/5"
                        : "text-navy hover:text-gold hover:bg-navy/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link to="/book" onClick={() => setMenuOpen(false)}>
                  <Button className="w-full mt-2 bg-gold hover:bg-gold-light text-navy font-bold tracking-widest text-xs">
                    BOOK NOW
                  </Button>
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
