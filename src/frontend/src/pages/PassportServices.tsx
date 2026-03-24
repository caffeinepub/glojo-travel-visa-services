import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  FileText,
  Shield,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import type { PassportService } from "../backend.d";
import { SAMPLE_PASSPORT, formatPrice } from "../data/sampleData";
import { usePassportServices } from "../hooks/useQueries";

export function PassportServices() {
  const { data: backendServices, isLoading } = usePassportServices();
  const services: PassportService[] =
    backendServices && backendServices.length > 0
      ? backendServices
      : SAMPLE_PASSPORT;

  const tierColors = [
    "border-gray-200",
    "border-gold bg-gold/5",
    "border-red-300 bg-red-50/50",
  ];
  const tierBadges = ["", "MOST POPULAR", "URGENT"];
  const tierBadgeColors = ["", "bg-gold text-navy", "bg-red-500 text-white"];

  return (
    <div>
      {/* Header */}
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
            Government Certified
          </p>
          <h1 className="hero-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Passport Services
          </h1>
          <p className="text-gray-300 max-w-xl">
            From standard renewals to emergency same-day issuance — handled by
            certified passport agents.
          </p>
        </div>
      </div>

      {/* Trust Banner */}
      <div className="bg-gold py-3">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center gap-8">
          {[
            { icon: Shield, text: "Government Certified Agency" },
            { icon: Star, text: "100% Approval Rate" },
            { icon: CheckCircle, text: "Secure Document Handling" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2">
              <Icon size={16} className="text-navy" />
              <span className="text-navy font-semibold text-sm">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy mb-3">
              Choose Your Processing Tier
            </h2>
            <p className="text-body-gray">
              Select the processing speed that fits your travel timeline.
            </p>
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              data-ocid="passport.loading_state"
            >
              {["sk1", "sk2", "sk3"].map((sk) => (
                <Skeleton key={sk} className="h-96" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((svc, idx) => (
                <motion.div
                  key={svc.id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  data-ocid={`passport.item.${idx + 1}`}
                >
                  <Card
                    className={`h-full border-2 ${tierColors[idx] || "border-gray-200"}`}
                  >
                    <CardContent className="p-6">
                      {tierBadges[idx] && (
                        <Badge
                          className={`${tierBadgeColors[idx]} font-bold text-xs mb-3`}
                        >
                          {tierBadges[idx]}
                        </Badge>
                      )}
                      <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center mb-4">
                        <FileText size={22} className="text-gold" />
                      </div>
                      <h3 className="font-bold text-navy text-xl mb-2">
                        {svc.title}
                      </h3>
                      <p className="text-body-gray text-sm leading-relaxed mb-4">
                        {svc.description}
                      </p>

                      <div className="flex items-center gap-2 bg-navy/5 rounded-lg p-3 mb-4">
                        <Clock size={16} className="text-gold" />
                        <div>
                          <div className="text-navy font-bold text-sm">
                            {svc.processingDays.toString()} business days
                          </div>
                          <div className="text-xs text-body-gray">
                            Processing time
                          </div>
                        </div>
                      </div>

                      <div className="text-gold font-bold text-3xl mb-1">
                        {formatPrice(svc.price)}
                      </div>
                      <p className="text-xs text-body-gray mb-5">
                        Government fees not included
                      </p>

                      <h4 className="font-semibold text-navy text-sm mb-3">
                        Requirements:
                      </h4>
                      <ul className="space-y-1.5 mb-6">
                        {svc.requirements.map((req) => (
                          <li
                            key={req}
                            className="flex items-start gap-2 text-xs text-body-gray"
                          >
                            <CheckCircle
                              size={12}
                              className="text-gold mt-0.5 flex-shrink-0"
                            />{" "}
                            {req}
                          </li>
                        ))}
                      </ul>

                      <Link
                        to={"/book" as string}
                        search={{ service: "passport", id: String(svc.id) }}
                        data-ocid={`passport.book_button.${idx + 1}`}
                      >
                        <Button
                          className={`w-full rounded-sm font-bold tracking-wider text-xs ${
                            idx === 1
                              ? "bg-gold hover:bg-gold-light text-navy"
                              : "bg-navy hover:bg-navy-light text-white"
                          }`}
                        >
                          GET STARTED <ArrowRight size={12} className="ml-1" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy mb-3">
              Our Simple Process
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            {[
              {
                step: "01",
                title: "Book Online",
                desc: "Choose your processing tier and fill out the form",
              },
              {
                step: "02",
                title: "Submit Docs",
                desc: "Upload or deliver your required documents",
              },
              {
                step: "03",
                title: "Expert Review",
                desc: "Our certified agents verify and process your application",
              },
              {
                step: "04",
                title: "Delivery",
                desc: "Receive your passport via secure courier or pickup",
              },
            ].map(({ step, title, desc }) => (
              <div key={step}>
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center mx-auto mb-3 text-navy font-bold">
                  {step}
                </div>
                <h4 className="font-bold text-navy mb-1">{title}</h4>
                <p className="text-body-gray text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
