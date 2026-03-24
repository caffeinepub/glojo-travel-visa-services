import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Calendar,
  CheckCircle,
  CreditCard,
  FileText,
  Loader2,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Variant_cancelled_pending_completed_confirmed,
  Variant_paid_refunded_unpaid,
  Variant_passport_travel_transport_visa,
} from "../backend.d";
import type { Booking } from "../backend.d";
import {
  SAMPLE_PACKAGES,
  SAMPLE_PASSPORT,
  SAMPLE_TRANSPORT,
  SAMPLE_VISA,
  formatPrice,
} from "../data/sampleData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useCreateBooking,
  useCreateCheckoutSession,
  useIsStripeConfigured,
} from "../hooks/useQueries";

const SERVICE_MAP = {
  travel: {
    data: SAMPLE_PACKAGES,
    label: "Travel Package",
    type: Variant_passport_travel_transport_visa.travel,
    priceField: "price" as const,
  },
  transport: {
    data: SAMPLE_TRANSPORT,
    label: "Transport Service",
    type: Variant_passport_travel_transport_visa.transport,
    priceField: "price" as const,
  },
  passport: {
    data: SAMPLE_PASSPORT,
    label: "Passport Service",
    type: Variant_passport_travel_transport_visa.passport,
    priceField: "price" as const,
  },
  visa: {
    data: SAMPLE_VISA,
    label: "Visa Assistance",
    type: Variant_passport_travel_transport_visa.visa,
    priceField: "fee" as const,
  },
};

export function BookingFlow() {
  const routerState = useRouterState();
  const searchParams = new URLSearchParams(routerState.location.searchStr);
  const navigate = useNavigate();
  const { identity, login } = useInternetIdentity();

  const serviceParam = searchParams.get("service") || "travel";
  const idParam = searchParams.get("id");

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    travelDate: "",
    numTravelers: "1",
    notes: "",
  });

  const createBooking = useCreateBooking();
  const createCheckout = useCreateCheckoutSession();
  const { data: stripeConfigured } = useIsStripeConfigured();

  const serviceInfo =
    SERVICE_MAP[serviceParam as keyof typeof SERVICE_MAP] || SERVICE_MAP.travel;
  const serviceItem = idParam
    ? serviceInfo.data.find((d) => d.id.toString() === idParam)
    : serviceInfo.data[0];

  const price = serviceItem
    ? serviceInfo.priceField === "fee"
      ? (serviceItem as { fee: bigint }).fee
      : (serviceItem as { price: bigint }).price
    : 0n;

  const title = serviceItem
    ? "title" in serviceItem
      ? serviceItem.title
      : "destination" in serviceItem
        ? (serviceItem as { destination: string }).destination
        : "Service"
    : "Service";

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleBooking = async () => {
    if (!identity) {
      toast.error("Please log in to continue booking.");
      login();
      return;
    }
    if (!form.customerName || !form.customerEmail || !form.customerPhone) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      const booking: Booking = {
        id: 0n,
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        serviceType: serviceInfo.type,
        serviceId: serviceItem ? serviceItem.id : 1n,
        status: Variant_cancelled_pending_completed_confirmed.pending,
        paymentStatus: Variant_paid_refunded_unpaid.unpaid,
        userId: identity.getPrincipal(),
        createdAt: BigInt(Date.now()) * 1_000_000n,
        totalAmount: price,
        notes: form.notes,
        travelDate: form.travelDate
          ? BigInt(new Date(form.travelDate).getTime()) * 1_000_000n
          : undefined,
        numTravelers: form.numTravelers ? BigInt(form.numTravelers) : undefined,
        stripeSessionId: undefined,
      };

      const bookingId = await createBooking.mutateAsync(booking);

      if (stripeConfigured && price > 0n) {
        const successUrl = `${window.location.origin}/my-bookings?payment=success`;
        const cancelUrl = `${window.location.origin}/book?service=${serviceParam}&id=${idParam}`;
        const sessionUrl = await createCheckout.mutateAsync({
          items: [
            {
              productName: title,
              currency: "usd",
              quantity: 1n,
              priceInCents: price,
              productDescription: serviceInfo.label,
            },
          ],
          successUrl,
          cancelUrl,
        });
        window.location.href = sessionUrl;
      } else {
        toast.success(`Booking #${bookingId} created successfully!`);
        navigate({ to: "/my-bookings" });
      }
    } catch {
      toast.error("Booking failed. Please try again.");
    }
  };

  if (!identity) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
        <Card className="max-w-md w-full mx-4 border-0 shadow-navy">
          <CardContent className="p-10 text-center">
            <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={28} className="text-gold" />
            </div>
            <h2 className="text-2xl font-bold text-navy mb-3">
              Sign In to Book
            </h2>
            <p className="text-body-gray mb-6">
              Please log in to complete your booking.
            </p>
            <Button
              onClick={login}
              className="bg-gold hover:bg-gold-light text-navy font-bold tracking-wider w-full"
              data-ocid="booking.login_button"
            >
              LOGIN TO CONTINUE
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        {/* Steps */}
        <div className="flex items-center justify-center mb-10">
          {["Service Summary", "Your Details", "Payment"].map((label, idx) => (
            <div key={label} className="flex items-center">
              <div
                className={`flex items-center gap-2 ${
                  idx === 1 ? "text-gold" : "text-body-gray"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    idx === 1
                      ? "bg-gold text-navy"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {idx + 1}
                </div>
                <span className="text-sm font-medium hidden sm:block">
                  {label}
                </span>
              </div>
              {idx < 2 && <div className="w-12 h-px bg-gray-300 mx-2" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-sm" data-ocid="booking.form">
              <CardHeader className="pb-4">
                <CardTitle className="text-navy">Your Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold text-navy mb-1.5 block">
                      Full Name *
                    </Label>
                    <Input
                      value={form.customerName}
                      onChange={(e) => update("customerName", e.target.value)}
                      placeholder="John Doe"
                      data-ocid="booking.name_input"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-semibold text-navy mb-1.5 block">
                      Email Address *
                    </Label>
                    <Input
                      type="email"
                      value={form.customerEmail}
                      onChange={(e) => update("customerEmail", e.target.value)}
                      placeholder="john@example.com"
                      data-ocid="booking.email_input"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-semibold text-navy mb-1.5 block">
                      Phone Number *
                    </Label>
                    <Input
                      value={form.customerPhone}
                      onChange={(e) => update("customerPhone", e.target.value)}
                      placeholder="+1 234 567 8900"
                      data-ocid="booking.phone_input"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-semibold text-navy mb-1.5 block">
                      Travel Date
                    </Label>
                    <Input
                      type="date"
                      value={form.travelDate}
                      onChange={(e) => update("travelDate", e.target.value)}
                      data-ocid="booking.date_input"
                    />
                  </div>
                </div>
                {(serviceParam === "travel" ||
                  serviceParam === "transport") && (
                  <div>
                    <Label className="text-sm font-semibold text-navy mb-1.5 block">
                      Number of Travelers
                    </Label>
                    <Input
                      type="number"
                      min="1"
                      max="50"
                      value={form.numTravelers}
                      onChange={(e) => update("numTravelers", e.target.value)}
                      data-ocid="booking.travelers_input"
                    />
                  </div>
                )}
                <div>
                  <Label className="text-sm font-semibold text-navy mb-1.5 block">
                    Special Requests / Notes
                  </Label>
                  <Textarea
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    placeholder="Any special requirements, dietary needs, or notes..."
                    rows={3}
                    data-ocid="booking.notes_textarea"
                  />
                </div>

                <Button
                  onClick={handleBooking}
                  disabled={createBooking.isPending || createCheckout.isPending}
                  className="w-full bg-gold hover:bg-gold-light text-navy font-bold tracking-wider py-6 rounded-sm mt-2"
                  data-ocid="booking.submit_button"
                >
                  {createBooking.isPending || createCheckout.isPending ? (
                    <>
                      <Loader2 size={16} className="mr-2 animate-spin" />{" "}
                      Processing...
                    </>
                  ) : stripeConfigured && price > 0n ? (
                    <>
                      <CreditCard size={16} className="mr-2" /> PROCEED TO
                      PAYMENT
                    </>
                  ) : (
                    <>
                      <CheckCircle size={16} className="mr-2" /> CONFIRM BOOKING
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Summary */}
          <div>
            <Card className="border-0 shadow-sm sticky top-24">
              <CardHeader className="pb-3 bg-navy rounded-t-lg">
                <CardTitle className="text-white text-base">
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <Badge className="bg-gold/10 text-gold border-gold/30 text-xs mb-3">
                  {serviceInfo.label}
                </Badge>
                <h3 className="font-bold text-navy text-lg mb-3">{title}</h3>

                <div className="space-y-2 mb-4 text-sm">
                  {serviceParam === "travel" &&
                    serviceItem &&
                    "duration" in serviceItem && (
                      <div className="flex items-center gap-2 text-body-gray">
                        <Calendar size={14} className="text-gold" />
                        {(
                          serviceItem as { duration: bigint }
                        ).duration.toString()}{" "}
                        days
                      </div>
                    )}
                  {(serviceParam === "travel" ||
                    serviceParam === "transport") && (
                    <div className="flex items-center gap-2 text-body-gray">
                      <Users size={14} className="text-gold" />
                      {form.numTravelers} traveler
                      {form.numTravelers !== "1" ? "s" : ""}
                    </div>
                  )}
                  {serviceParam === "passport" &&
                    serviceItem &&
                    "processingDays" in serviceItem && (
                      <div className="flex items-center gap-2 text-body-gray">
                        <FileText size={14} className="text-gold" />
                        {(
                          serviceItem as { processingDays: bigint }
                        ).processingDays.toString()}{" "}
                        business days
                      </div>
                    )}
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-body-gray text-sm">Total Amount</span>
                    <span className="text-navy font-bold text-xl">
                      {price > 0n ? formatPrice(price) : "Custom"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
