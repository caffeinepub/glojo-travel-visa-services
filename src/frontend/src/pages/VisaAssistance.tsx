import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  DollarSign,
  Flag,
  Globe,
} from "lucide-react";
import { motion } from "motion/react";
import { Variant_workPermit_transit_business_student_tourist } from "../backend.d";
import type { VisaService } from "../backend.d";
import { SAMPLE_VISA, formatPrice } from "../data/sampleData";
import { useVisaServices } from "../hooks/useQueries";

const VISA_TYPE_LABELS: Record<string, string> = {
  [Variant_workPermit_transit_business_student_tourist.tourist]: "Tourist",
  [Variant_workPermit_transit_business_student_tourist.business]: "Business",
  [Variant_workPermit_transit_business_student_tourist.student]: "Student",
  [Variant_workPermit_transit_business_student_tourist.transit]: "Transit",
  [Variant_workPermit_transit_business_student_tourist.workPermit]:
    "Work Permit",
};

const VISA_TYPE_COLORS: Record<string, string> = {
  [Variant_workPermit_transit_business_student_tourist.tourist]:
    "bg-blue-100 text-blue-800",
  [Variant_workPermit_transit_business_student_tourist.business]:
    "bg-purple-100 text-purple-800",
  [Variant_workPermit_transit_business_student_tourist.student]:
    "bg-green-100 text-green-800",
  [Variant_workPermit_transit_business_student_tourist.transit]:
    "bg-orange-100 text-orange-800",
  [Variant_workPermit_transit_business_student_tourist.workPermit]:
    "bg-red-100 text-red-800",
};

export function VisaAssistance() {
  const { data: backendServices, isLoading } = useVisaServices();
  const services: VisaService[] =
    backendServices && backendServices.length > 0
      ? backendServices
      : SAMPLE_VISA;

  return (
    <div>
      {/* Header */}
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
            150+ Countries
          </p>
          <h1 className="hero-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Visa Assistance
          </h1>
          <p className="text-gray-300 max-w-xl">
            End-to-end visa application support — tourist, business, student,
            transit, and work permits worldwide.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy mb-3">
              Available Visa Services
            </h2>
            <p className="text-body-gray">
              Expert guidance for every visa type and destination.
            </p>
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              data-ocid="visa.loading_state"
            >
              {["sk1", "sk2", "sk3", "sk4"].map((sk) => (
                <Skeleton key={sk} className="h-80" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((svc, idx) => (
                <motion.div
                  key={svc.id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx % 4) * 0.1 }}
                  data-ocid={`visa.item.${idx + 1}`}
                >
                  <Card className="h-full border-0 shadow-sm hover:shadow-navy transition-all duration-300 bg-white">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center">
                          <Flag size={18} className="text-gold" />
                        </div>
                        <Badge
                          className={`text-xs ${VISA_TYPE_COLORS[svc.visaType] || "bg-gray-100 text-gray-800"}`}
                        >
                          {VISA_TYPE_LABELS[svc.visaType]}
                        </Badge>
                      </div>
                      <h3 className="font-bold text-navy text-base mb-1">
                        {svc.title}
                      </h3>
                      <p className="text-gold font-semibold text-sm mb-2">
                        {svc.country}
                      </p>
                      <p className="text-body-gray text-xs leading-relaxed mb-3">
                        {svc.description}
                      </p>

                      <div className="grid grid-cols-2 gap-2 mb-3">
                        <div className="bg-gray-50 rounded p-2">
                          <div className="flex items-center gap-1 text-xs text-body-gray mb-0.5">
                            <Clock size={10} /> Processing
                          </div>
                          <div className="text-navy font-bold text-xs">
                            {svc.processingDays.toString()} days
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded p-2">
                          <div className="flex items-center gap-1 text-xs text-body-gray mb-0.5">
                            <DollarSign size={10} /> Fee
                          </div>
                          <div className="text-navy font-bold text-xs">
                            {formatPrice(svc.fee)}
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-xs font-semibold text-navy mb-2">
                          Requirements:
                        </p>
                        <ul className="space-y-1">
                          {svc.requirements.slice(0, 3).map((req) => (
                            <li
                              key={req}
                              className="flex items-start gap-1.5 text-xs text-body-gray"
                            >
                              <CheckCircle
                                size={10}
                                className="text-gold mt-0.5 flex-shrink-0"
                              />{" "}
                              {req}
                            </li>
                          ))}
                          {svc.requirements.length > 3 && (
                            <li className="text-xs text-gold">
                              +{svc.requirements.length - 3} more
                            </li>
                          )}
                        </ul>
                      </div>

                      <Link
                        to={"/book" as string}
                        search={{ service: "visa", id: String(svc.id) }}
                        data-ocid={`visa.book_button.${idx + 1}`}
                      >
                        <Button className="w-full bg-gold hover:bg-gold-light text-navy font-bold text-xs tracking-wider rounded-sm">
                          APPLY NOW <ArrowRight size={12} className="ml-1" />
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

      {/* Why Choose Us */}
      <section className="py-16 bg-navy">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">
              Why Choose GLOJO for Visas?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              {
                icon: Globe,
                title: "150+ Countries",
                desc: "Global visa support coverage",
              },
              {
                icon: CheckCircle,
                title: "97% Success Rate",
                desc: "Expert application handling",
              },
              {
                icon: Clock,
                title: "Faster Processing",
                desc: "Priority appointment booking",
              },
              {
                icon: DollarSign,
                title: "Transparent Fees",
                desc: "No hidden charges ever",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title}>
                <Icon size={32} className="text-gold mx-auto mb-3" />
                <h4 className="text-white font-bold mb-1">{title}</h4>
                <p className="text-gray-400 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
