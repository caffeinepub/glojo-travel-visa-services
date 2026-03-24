import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  Globe,
  Phone,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

export function Corporate() {
  return (
    <div>
      <div
        className="py-24 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #071428, #0B1F3A, #102B4A)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-3">
            Enterprise Solutions
          </p>
          <h1 className="hero-display text-5xl font-bold text-white mb-5 max-w-2xl">
            Corporate Travel <span className="text-gold">&amp; Logistics</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mb-8">
            Streamline your entire corporate travel program with dedicated
            account management, bulk bookings, and priority support.
          </p>
          <Link to="/contact">
            <Button className="bg-gold hover:bg-gold-light text-navy font-bold tracking-widest px-8 py-6 rounded-sm">
              REQUEST A CORPORATE QUOTE{" "}
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy mb-3">
              Corporate Travel Solutions
            </h2>
            <p className="text-body-gray">
              Everything your business needs for seamless global travel.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Briefcase,
                title: "Dedicated Account Manager",
                desc: "A dedicated travel manager for your business, available 24/7.",
              },
              {
                icon: Globe,
                title: "Global Visa Support",
                desc: "Bulk visa processing for teams traveling to 150+ countries.",
              },
              {
                icon: Users,
                title: "Group Travel",
                desc: "Coordinated bookings for conferences, site visits, and team trips.",
              },
              {
                icon: TrendingUp,
                title: "Expense Reporting",
                desc: "Centralized billing, invoicing, and travel expense management.",
              },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center mb-4">
                      <Icon size={22} className="text-gold" />
                    </div>
                    <h3 className="font-bold text-navy text-lg mb-2">
                      {title}
                    </h3>
                    <p className="text-body-gray text-sm">{desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Elevate Your Corporate Travel?
          </h2>
          <p className="text-gray-300 mb-8">
            Contact our enterprise team for a custom quote and dedicated
            onboarding.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-gold hover:bg-gold-light text-navy font-bold tracking-widest px-8">
                <Phone size={16} className="mr-2" /> SPEAK TO AN EXPERT
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
