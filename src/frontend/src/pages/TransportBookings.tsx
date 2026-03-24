import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Car,
  CheckCircle,
  Clock,
  MapPin,
  Plane,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { Variant_charterFlight_carHire_groupTransport_airportTransfer } from "../backend.d";
import type { TransportService } from "../backend.d";
import { SAMPLE_TRANSPORT, formatPrice } from "../data/sampleData";
import { useTransportServices } from "../hooks/useQueries";

const TYPE_ICONS: Record<string, React.ElementType> = {
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.airportTransfer]:
    MapPin,
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.carHire]: Car,
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.charterFlight]:
    Plane,
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.groupTransport]:
    Users,
};

const TYPE_LABELS: Record<string, string> = {
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.airportTransfer]:
    "Airport Transfer",
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.carHire]:
    "Car Hire",
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.charterFlight]:
    "Charter Flight",
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.groupTransport]:
    "Group Transport",
};

const TYPE_FEATURES: Record<string, string[]> = {
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.airportTransfer]:
    [
      "Meet & Greet Service",
      "Flight Tracking",
      "Premium Vehicles",
      "Available 24/7",
    ],
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.carHire]: [
    "GPS Navigation Included",
    "Comprehensive Insurance",
    "Economy to Luxury",
    "Unlimited Mileage",
  ],
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.charterFlight]:
    [
      "Flexible Scheduling",
      "Private & Semi-Private",
      "Global Routes",
      "Catering Available",
    ],
  [Variant_charterFlight_carHire_groupTransport_airportTransfer.groupTransport]:
    [
      "Capacity: 8–50 PAX",
      "Event Coordination",
      "Multiple Stops",
      "Corporate Rates",
    ],
};

export function TransportBookings() {
  const { data: backendServices, isLoading } = useTransportServices();
  const services: TransportService[] =
    backendServices && backendServices.length > 0
      ? backendServices
      : SAMPLE_TRANSPORT;

  return (
    <div>
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
            Get Moving
          </p>
          <h1 className="hero-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Transport Bookings
          </h1>
          <p className="text-gray-300 max-w-xl">
            Airport transfers, car hire, charter flights, and group transport
            solutions — available worldwide.
          </p>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              data-ocid="transport.loading_state"
            >
              {["sk1", "sk2", "sk3", "sk4"].map((sk) => (
                <Skeleton key={sk} className="h-80" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((svc, idx) => {
                const Icon = TYPE_ICONS[svc.serviceType] || Car;
                const features = TYPE_FEATURES[svc.serviceType] || [];
                return (
                  <motion.div
                    key={svc.id.toString()}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    data-ocid={`transport.item.${idx + 1}`}
                  >
                    <Card className="h-full border-0 shadow-sm hover:shadow-navy transition-all duration-300 bg-white group">
                      <CardContent className="p-6">
                        <div className="w-14 h-14 bg-navy rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                          <Icon size={26} className="text-gold" />
                        </div>
                        <Badge
                          variant="secondary"
                          className="mb-3 text-xs capitalize"
                        >
                          {TYPE_LABELS[svc.serviceType]}
                        </Badge>
                        <h3 className="font-bold text-navy text-xl mb-2">
                          {svc.title}
                        </h3>
                        <p className="text-body-gray text-sm leading-relaxed mb-4">
                          {svc.description}
                        </p>
                        <ul className="space-y-1.5 mb-5">
                          {features.map((f) => (
                            <li
                              key={f}
                              className="flex items-center gap-2 text-xs text-body-gray"
                            >
                              <CheckCircle
                                size={12}
                                className="text-gold flex-shrink-0"
                              />{" "}
                              {f}
                            </li>
                          ))}
                        </ul>
                        <div className="border-t border-gray-100 pt-4">
                          <div className="mb-3">
                            <div className="text-xs text-body-gray">
                              Starting from
                            </div>
                            <div className="text-navy font-bold text-2xl">
                              {svc.price === 0n
                                ? "Custom Quote"
                                : formatPrice(svc.price)}
                            </div>
                          </div>
                          <Link
                            to={"/book" as string}
                            search={{
                              service: "transport",
                              id: String(svc.id),
                            }}
                            data-ocid={`transport.book_button.${idx + 1}`}
                          >
                            <Button className="w-full bg-gold hover:bg-gold-light text-navy font-bold text-xs tracking-wider rounded-sm">
                              BOOK NOW <ArrowRight size={12} className="ml-1" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Info Strip */}
      <section className="py-12 bg-navy">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: Clock,
                title: "24/7 Availability",
                desc: "Round-the-clock support for all transport needs",
              },
              {
                icon: CheckCircle,
                title: "Verified Operators",
                desc: "All transport providers are vetted and certified",
              },
              {
                icon: Car,
                title: "Premium Fleet",
                desc: "Economy to executive class vehicles available",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center">
                <Icon size={32} className="text-gold mb-3" />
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
