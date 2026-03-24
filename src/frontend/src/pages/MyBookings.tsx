import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock, LogIn, MapPin } from "lucide-react";
import { motion } from "motion/react";
import {
  formatPrice,
  paymentColors,
  serviceTypeLabel,
  statusColors,
} from "../data/sampleData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useMyBookings } from "../hooks/useQueries";

function formatDate(ns: bigint): string {
  return new Date(Number(ns / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function MyBookings() {
  const { identity, login } = useInternetIdentity();
  const { data: bookings, isLoading } = useMyBookings();

  if (!identity) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
        <Card className="max-w-md w-full mx-4 border-0 shadow-navy text-center">
          <CardContent className="p-10">
            <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
              <LogIn size={28} className="text-gold" />
            </div>
            <h2 className="text-2xl font-bold text-navy mb-3">
              Sign In Required
            </h2>
            <p className="text-body-gray mb-6">
              Please log in to view your booking history.
            </p>
            <Button
              onClick={login}
              className="bg-gold hover:bg-gold-light text-navy font-bold tracking-wider w-full"
              data-ocid="mybookings.login_button"
            >
              <LogIn size={16} className="mr-2" /> LOGIN TO VIEW BOOKINGS
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="hero-display text-4xl font-bold text-white mb-2">
            My Bookings
          </h1>
          <p className="text-gray-300">
            Track and manage all your travel bookings in one place.
          </p>
        </div>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          {isLoading ? (
            <div className="space-y-4" data-ocid="mybookings.loading_state">
              {(["sk1", "sk2", "sk3"] as const).map((sk) => (
                <Skeleton key={sk} className="h-32" />
              ))}
            </div>
          ) : !bookings || bookings.length === 0 ? (
            <div
              className="text-center py-20"
              data-ocid="mybookings.empty_state"
            >
              <div className="w-20 h-20 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar size={36} className="text-navy" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">
                No Bookings Yet
              </h3>
              <p className="text-body-gray mb-6">
                Start planning your next adventure with GLOJO.
              </p>
              <Link to="/travel-packages">
                <Button className="bg-gold hover:bg-gold-light text-navy font-bold tracking-wider">
                  EXPLORE PACKAGES <ArrowRight size={14} className="ml-2" />
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking, idx) => (
                <motion.div
                  key={booking.id.toString()}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  data-ocid={`mybookings.item.${idx + 1}`}
                >
                  <Card className="border-0 shadow-sm bg-white">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {serviceTypeLabel[booking.serviceType] ||
                                booking.serviceType}
                            </Badge>
                            <Badge
                              className={`text-xs ${statusColors[booking.status] || "bg-gray-100"}`}
                            >
                              {booking.status}
                            </Badge>
                            <Badge
                              className={`text-xs ${paymentColors[booking.paymentStatus] || "bg-gray-100"}`}
                            >
                              {booking.paymentStatus}
                            </Badge>
                          </div>
                          <h3 className="font-bold text-navy text-lg">
                            {booking.customerName}
                          </h3>
                          <div className="flex flex-wrap gap-4 mt-2 text-sm text-body-gray">
                            <span className="flex items-center gap-1">
                              <Clock size={13} className="text-gold" /> Booked{" "}
                              {formatDate(booking.createdAt)}
                            </span>
                            {booking.travelDate && (
                              <span className="flex items-center gap-1">
                                <MapPin size={13} className="text-gold" />{" "}
                                Travel {formatDate(booking.travelDate)}
                              </span>
                            )}
                            {booking.numTravelers && (
                              <span>
                                {booking.numTravelers.toString()} traveler(s)
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-navy font-bold text-xl">
                            {formatPrice(booking.totalAmount)}
                          </div>
                          <div className="text-xs text-body-gray mt-1">
                            Booking #{booking.id.toString()}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
