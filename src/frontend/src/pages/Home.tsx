import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Car,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  FileText,
  Globe,
  Plane,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  SAMPLE_PACKAGES,
  SAMPLE_PASSPORT,
  TESTIMONIALS,
  formatPrice,
} from "../data/sampleData";

const TRUST_ITEMS = [
  { icon: Award, label: "IATA Accredited", sub: "Certified Agency" },
  {
    icon: FileText,
    label: "Certified Passport Agency",
    sub: "Government Approved",
  },
  { icon: CreditCard, label: "Secure Payments", sub: "256-bit SSL Encryption" },
  { icon: Globe, label: "Global Reach", sub: "150+ Countries" },
];

const CORE_SERVICES = [
  {
    icon: Plane,
    title: "Travel Packages",
    desc: "Curated international travel experiences — cultural, adventure, honeymoon, and business tours.",
    href: "/travel-packages",
    color: "from-blue-50 to-blue-100",
  },
  {
    icon: Car,
    title: "Transport Bookings",
    desc: "Airport transfers, car hire, charter flights, and group transport solutions worldwide.",
    href: "/transport",
    color: "from-amber-50 to-amber-100",
  },
  {
    icon: FileText,
    title: "Passport Services",
    desc: "Standard, express, and emergency passport processing handled by certified experts.",
    href: "/passport",
    color: "from-green-50 to-green-100",
  },
  {
    icon: Globe,
    title: "Visa Assistance",
    desc: "End-to-end visa application support for 150+ countries — tourist, business, student, and work permits.",
    href: "/visa",
    color: "from-purple-50 to-purple-100",
  },
];

export function Home() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const prevTestimonial = () =>
    setTestimonialIndex(
      (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  const nextTestimonial = () =>
    setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length);

  const visible = [
    TESTIMONIALS[testimonialIndex],
    TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 2) % TESTIMONIALS.length],
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #071428 0%, #0B1F3A 50%, #102B4A 100%)",
        }}
      >
        {/* Hero BG image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-airport.dim_1600x700.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent" />

        {/* World map decorative overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 700'%3E%3Ccircle cx='720' cy='350' r='300' fill='none' stroke='%23C6A24A' stroke-width='1'/%3E%3Ccircle cx='720' cy='350' r='200' fill='none' stroke='%23C6A24A' stroke-width='0.5'/%3E%3C/svg%3E")`,
            backgroundSize: "cover",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 py-20 lg:py-28">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="bg-gold/20 text-gold border-gold/40 tracking-widest text-xs mb-4">
                IATA ACCREDITED · GLOBALLY TRUSTED
              </Badge>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hero-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Your World,
              <span className="text-gold"> Perfectly </span>
              <br />
              Arranged.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg"
            >
              International-grade travel packages, seamless transport, passport
              processing, and visa services — all managed by certified global
              travel experts.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/book" data-ocid="hero.start_journey_button">
                <Button className="bg-gold hover:bg-gold-light text-navy font-bold tracking-widest text-sm px-8 py-6 rounded-sm shadow-gold">
                  START YOUR JOURNEY <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
              <Link to="/travel-packages">
                <Button
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10 font-semibold tracking-wider text-sm px-8 py-6 rounded-sm"
                >
                  EXPLORE PACKAGES
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex gap-8 mt-10 pt-8 border-t border-white/10"
            >
              {[
                { value: "50K+", label: "Happy Travelers" },
                { value: "150+", label: "Countries Covered" },
                { value: "15+", label: "Years Experience" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-gold font-bold text-2xl">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-xs tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-navy-light py-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TRUST_ITEMS.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3 py-2">
                <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-gold" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">
                    {label}
                  </div>
                  <div className="text-gray-400 text-xs">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 bg-white" data-ocid="services.section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
              What We Offer
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
              Our Core Services
            </h2>
            <p className="text-body-gray max-w-xl mx-auto">
              End-to-end travel management from booking to landing — handled by
              certified professionals.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map(
              ({ icon: Icon, title, desc, href, color }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link to={href}>
                    <Card className="h-full hover:shadow-navy transition-shadow duration-300 border-0 shadow-sm group cursor-pointer">
                      <CardContent className="p-6">
                        <div
                          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}
                        >
                          <Icon size={26} className="text-navy" />
                        </div>
                        <h3 className="font-bold text-navy text-lg mb-2">
                          {title}
                        </h3>
                        <p className="text-body-gray text-sm leading-relaxed">
                          {desc}
                        </p>
                        <div className="flex items-center gap-1 mt-4 text-gold font-semibold text-xs tracking-wider">
                          LEARN MORE <ArrowRight size={12} />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 bg-white" data-ocid="packages.section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
              Hand-Picked
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
              Featured Travel Experiences
            </h2>
            <p className="text-body-gray max-w-xl mx-auto">
              From ancient temples to ultramodern skylines — discover the
              world's most extraordinary destinations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SAMPLE_PACKAGES.map((pkg, idx) => (
              <motion.div
                key={pkg.id.toString()}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                data-ocid={`packages.item.${idx + 1}`}
              >
                <Card className="overflow-hidden border-0 shadow-sm hover:shadow-navy transition-all duration-300 group h-full">
                  <div className="relative overflow-hidden">
                    <img
                      src={pkg.imageUrl}
                      alt={pkg.destination}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-3 left-3 bg-navy/80 text-white border-0 capitalize text-xs">
                      {pkg.category}
                    </Badge>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-bold text-navy text-lg leading-tight mb-1">
                      {pkg.destination}
                    </h3>
                    <p className="text-gold font-semibold text-sm tracking-wider mb-2">
                      {pkg.title}
                    </p>
                    <p className="text-body-gray text-xs leading-relaxed mb-3 line-clamp-2">
                      {pkg.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-body-gray mb-4">
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {pkg.duration.toString()} days
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={12} /> Group & Private
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-body-gray">From</div>
                        <div className="text-navy font-bold text-lg">
                          {formatPrice(pkg.price)}
                        </div>
                      </div>
                      <Link
                        to={"/book" as string}
                        search={{ service: "travel", id: String(pkg.id) }}
                      >
                        <Button
                          size="sm"
                          className="bg-gold hover:bg-gold-light text-navy font-bold text-xs tracking-wider rounded-sm"
                        >
                          BOOK NOW
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/travel-packages" data-ocid="packages.view_all_button">
              <Button
                variant="outline"
                className="border-navy text-navy hover:bg-navy hover:text-white font-bold tracking-wider text-xs px-8 rounded-sm"
              >
                VIEW ALL PACKAGES <ArrowRight size={14} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Simplified Solutions */}
      <section className="py-20" style={{ background: "#F3F5F7" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
              Why GLOJO
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
              Simplified Solutions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Car,
                title: "Seamless Transport",
                points: [
                  "24/7 Airport Transfers",
                  "Premium Fleet",
                  "Corporate Accounts",
                  "Real-time Tracking",
                ],
                href: "/transport",
              },
              {
                icon: FileText,
                title: "Passport Processing",
                points: [
                  "Same-day Emergency Service",
                  "Government-Certified",
                  "100% Success Rate",
                  "Document Verification",
                ],
                href: "/passport",
              },
              {
                icon: Globe,
                title: "Visa Assistance",
                points: [
                  "150+ Country Coverage",
                  "Expert Consultations",
                  "Application Tracking",
                  "Interview Prep",
                ],
                href: "/visa",
              },
            ].map(({ icon: Icon, title, points, href }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
              >
                <Card className="border-0 shadow-sm h-full">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-navy rounded-xl flex items-center justify-center mb-5">
                      <Icon size={26} className="text-gold" />
                    </div>
                    <h3 className="font-bold text-navy text-xl mb-4">
                      {title}
                    </h3>
                    <ul className="space-y-2.5 mb-6">
                      {points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-center gap-2 text-body-gray text-sm"
                        >
                          <CheckCircle
                            size={14}
                            className="text-gold flex-shrink-0"
                          />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <Link to={href}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-gold text-gold hover:bg-gold hover:text-navy font-semibold tracking-wider text-xs rounded-sm w-full"
                      >
                        LEARN MORE
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Passport Tiers Preview */}
      <section className="py-20 bg-navy">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
              Fast & Reliable
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Passport Processing Tiers
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Choose the processing speed that fits your timeline.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_PASSPORT.map((svc, idx) => (
              <motion.div
                key={svc.id.toString()}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card
                  className={`border ${idx === 1 ? "border-gold bg-gold/5" : "border-white/10 bg-white/5"} h-full`}
                >
                  <CardContent className="p-6">
                    {idx === 1 && (
                      <Badge className="bg-gold text-navy font-bold text-xs mb-3">
                        MOST POPULAR
                      </Badge>
                    )}
                    <h3 className="font-bold text-white text-xl mb-1">
                      {svc.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                      {svc.description}
                    </p>
                    <div className="text-gold font-bold text-3xl mb-1">
                      {formatPrice(svc.price)}
                    </div>
                    <p className="text-gray-400 text-xs mb-5">
                      <Clock size={12} className="inline mr-1" />
                      {svc.processingDays.toString()}–
                      {(Number(svc.processingDays) + 5).toString()} business
                      days
                    </p>
                    <Link
                      to={"/book" as string}
                      search={{ service: "passport", id: String(svc.id) }}
                    >
                      <Button
                        className={`w-full rounded-sm font-bold tracking-wider text-xs ${
                          idx === 1
                            ? "bg-gold hover:bg-gold-light text-navy"
                            : "bg-white/10 hover:bg-white/20 text-white"
                        }`}
                      >
                        SELECT THIS PLAN
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white" data-ocid="testimonials.section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
              Client Stories
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
              What Our Clients Say
            </h2>
          </div>
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visible.map((t, idx) => (
                <motion.div
                  key={`${t.id}-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  data-ocid={`testimonials.item.${idx + 1}`}
                >
                  <Card className="h-full border-0 shadow-sm bg-gray-50">
                    <CardContent className="p-6">
                      <div className="flex gap-1 mb-4">
                        {["s1", "s2", "s3", "s4", "s5"]
                          .slice(0, t.rating)
                          .map((sk) => (
                            <Star
                              key={sk}
                              size={14}
                              fill="#C6A24A"
                              className="text-gold"
                            />
                          ))}
                      </div>
                      <p className="text-body-gray text-sm leading-relaxed italic mb-5">
                        &ldquo;{t.text}&rdquo;
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-navy rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {t.avatar}
                        </div>
                        <div>
                          <div className="font-semibold text-navy text-sm">
                            {t.name}
                          </div>
                          <div className="text-body-gray text-xs">
                            {t.role}, {t.company}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                type="button"
                onClick={prevTestimonial}
                className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                data-ocid="testimonials.prev_button"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                data-ocid="testimonials.next_button"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20"
        style={{
          background: "linear-gradient(135deg, #0B1F3A 0%, #102B4A 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="hero-display text-3xl lg:text-5xl font-bold text-white mb-4">
              Ready to <span className="text-gold">Explore the World?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Let our certified travel experts handle every detail of your
              journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book" data-ocid="cta.book_button">
                <Button className="bg-gold hover:bg-gold-light text-navy font-bold tracking-widest px-10 py-6 rounded-sm shadow-gold">
                  PLAN MY TRIP <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10 font-semibold tracking-wider px-10 py-6 rounded-sm"
                >
                  CONTACT AN EXPERT
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
