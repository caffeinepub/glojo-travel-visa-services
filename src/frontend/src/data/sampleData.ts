import {
  Variant_adventure_business_leisure_honeymoon,
  Variant_cancelled_pending_completed_confirmed,
  Variant_charterFlight_carHire_groupTransport_airportTransfer,
  Variant_emergency_express_standard,
  Variant_paid_refunded_unpaid,
  Variant_passport_travel_transport_visa,
  Variant_workPermit_transit_business_student_tourist,
} from "../backend.d";
import type {
  PassportService,
  TransportService,
  TravelPackage,
  VisaService,
} from "../backend.d";

export const SAMPLE_PACKAGES: TravelPackage[] = [
  {
    id: 1n,
    title: "Cultural Heritage Tour",
    destination: "Kyoto, Japan",
    duration: 7n,
    isAvailable: true,
    description:
      "Immerse yourself in ancient temples, serene bamboo forests, and authentic tea ceremonies in the cultural heart of Japan.",
    highlights: [
      "Arashiyama Bamboo Grove",
      "Fushimi Inari Shrine",
      "Geisha District Gion",
      "Traditional Tea Ceremony",
    ],
    imageUrl: "/assets/generated/dest-kyoto.dim_600x400.jpg",
    category: Variant_adventure_business_leisure_honeymoon.leisure,
    price: 129900n,
  },
  {
    id: 2n,
    title: "Grand Tour of Rome",
    destination: "Rome, Italy",
    duration: 10n,
    isAvailable: true,
    description:
      "Walk through millennia of history — from the Colosseum to Vatican City, experiencing la dolce vita at every step.",
    highlights: [
      "Colosseum & Roman Forum",
      "Vatican Museums & Sistine Chapel",
      "Trevi Fountain",
      "Authentic Pasta Masterclass",
    ],
    imageUrl: "/assets/generated/dest-rome.dim_600x400.jpg",
    category: Variant_adventure_business_leisure_honeymoon.leisure,
    price: 209900n,
  },
  {
    id: 3n,
    title: "Luxury Experience",
    destination: "Dubai, UAE",
    duration: 5n,
    isAvailable: true,
    description:
      "Experience ultra-luxury in the city of gold — rooftop dining, desert safaris, and the world's tallest tower.",
    highlights: [
      "Burj Khalifa Sky Deck",
      "Desert Safari & BBQ Dinner",
      "Dubai Mall & Gold Souk",
      "Luxury Yacht Cruise",
    ],
    imageUrl: "/assets/generated/dest-dubai.dim_600x400.jpg",
    category: Variant_adventure_business_leisure_honeymoon.honeymoon,
    price: 179900n,
  },
  {
    id: 4n,
    title: "Harbour City Explorer",
    destination: "Sydney, Australia",
    duration: 8n,
    isAvailable: true,
    description:
      "Discover iconic landmarks, pristine beaches, and vibrant culture in one of the world's most beautiful harbour cities.",
    highlights: [
      "Sydney Opera House Tour",
      "Bondi Beach",
      "Blue Mountains Day Trip",
      "Harbour Bridge Climb",
    ],
    imageUrl: "/assets/generated/dest-sydney.dim_600x400.jpg",
    category: Variant_adventure_business_leisure_honeymoon.adventure,
    price: 229900n,
  },
];

export const SAMPLE_TRANSPORT: TransportService[] = [
  {
    id: 1n,
    title: "Airport Transfer",
    serviceType:
      Variant_charterFlight_carHire_groupTransport_airportTransfer.airportTransfer,
    isAvailable: true,
    description:
      "Comfortable, reliable door-to-door airport transfers in premium vehicles. Available 24/7.",
    price: 8900n,
  },
  {
    id: 2n,
    title: "Car Hire",
    serviceType:
      Variant_charterFlight_carHire_groupTransport_airportTransfer.carHire,
    isAvailable: true,
    description:
      "Wide selection of premium vehicles for self-drive rental. From economy to luxury class, from $65/day.",
    price: 6500n,
  },
  {
    id: 3n,
    title: "Charter Flight",
    serviceType:
      Variant_charterFlight_carHire_groupTransport_airportTransfer.charterFlight,
    isAvailable: true,
    description:
      "Private and semi-private charter flights for groups. Flexible schedules and bespoke routes.",
    price: 0n,
  },
  {
    id: 4n,
    title: "Group Transport",
    serviceType:
      Variant_charterFlight_carHire_groupTransport_airportTransfer.groupTransport,
    isAvailable: true,
    description:
      "Coordinated group transport solutions for corporate events, tours, and conferences.",
    price: 29900n,
  },
];

export const SAMPLE_PASSPORT: PassportService[] = [
  {
    id: 1n,
    title: "Standard Processing",
    description:
      "Regular passport application and renewal service with complete document verification and submission.",
    processingDays: 15n,
    processingType: Variant_emergency_express_standard.standard,
    price: 15000n,
    requirements: [
      "Original birth certificate",
      "Government-issued photo ID",
      "Completed DS-11 form",
      "2 passport-size photos",
      "Proof of citizenship",
    ],
  },
  {
    id: 2n,
    title: "Express Processing",
    description:
      "Expedited passport service for urgent travel needs. Priority handling and fast-track government submission.",
    processingDays: 5n,
    processingType: Variant_emergency_express_standard.express,
    price: 28000n,
    requirements: [
      "All standard requirements",
      "Proof of travel within 14 days",
      "Notarized application",
      "Pre-paid return envelope",
    ],
  },
  {
    id: 3n,
    title: "Emergency Processing",
    description:
      "Same-day or next-day passport issuance for life-or-death emergencies or immediate international travel.",
    processingDays: 1n,
    processingType: Variant_emergency_express_standard.emergency,
    price: 45000n,
    requirements: [
      "All express requirements",
      "Emergency travel documentation",
      "Death/medical certificate (if applicable)",
      "In-person appointment mandatory",
    ],
  },
];

export const SAMPLE_VISA: VisaService[] = [
  {
    id: 1n,
    fee: 18500n,
    title: "UK Standard Visitor Visa",
    country: "United Kingdom",
    description:
      "Tourist and business visitor visa for UK travel. Valid for up to 6 months with multiple entries.",
    processingDays: 21n,
    visaType: Variant_workPermit_transit_business_student_tourist.tourist,
    requirements: [
      "Valid passport (6+ months)",
      "Bank statements (3 months)",
      "Hotel/accommodation proof",
      "Return flight tickets",
      "Travel insurance",
    ],
  },
  {
    id: 2n,
    fee: 22000n,
    title: "USA B1/B2 Visa",
    country: "United States",
    description:
      "Business and tourism visa for the United States. Valid for 10 years with multiple entries.",
    processingDays: 45n,
    visaType: Variant_workPermit_transit_business_student_tourist.tourist,
    requirements: [
      "DS-160 online application",
      "IBAN bank statement",
      "Employment letter",
      "Property ownership proof",
      "Passport photos",
    ],
  },
  {
    id: 3n,
    fee: 16000n,
    title: "Schengen Area Visa",
    country: "European Union",
    description:
      "Single visa granting access to 27 European Schengen Area countries for up to 90 days.",
    processingDays: 15n,
    visaType: Variant_workPermit_transit_business_student_tourist.tourist,
    requirements: [
      "Travel itinerary",
      "Hotel bookings",
      "Travel insurance (€30,000 min)",
      "Proof of funds",
      "Return flight bookings",
    ],
  },
  {
    id: 4n,
    fee: 9000n,
    title: "UAE Tourist Visa",
    country: "United Arab Emirates",
    description:
      "30 or 90-day tourist visa for Dubai and the UAE. Fast processing with online application.",
    processingDays: 3n,
    visaType: Variant_workPermit_transit_business_student_tourist.tourist,
    requirements: [
      "Passport scan (color)",
      "Passport photo",
      "Return tickets",
      "Hotel booking",
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Marketing Director",
    company: "TechCorp Global",
    avatar: "SM",
    rating: 5,
    text: "GLOJO handled our entire team's business travel to Singapore flawlessly. Visas processed in record time, and the airport transfers were impeccable. Truly MNC-level service.",
  },
  {
    id: 2,
    name: "James Okonkwo",
    role: "Senior Manager",
    company: "Meridian Finance",
    avatar: "JO",
    rating: 5,
    text: "I needed an emergency passport renewal before a critical client meeting in London. GLOJO had my passport ready in under 24 hours. Extraordinary professionalism.",
  },
  {
    id: 3,
    name: "Priya Nair",
    role: "Travel Blogger",
    company: "Wanderlust Weekly",
    avatar: "PN",
    rating: 5,
    text: "The Kyoto Heritage Tour was beyond anything I could have imagined. Every detail was curated to perfection. GLOJO turns travel into a luxury art form.",
  },
  {
    id: 4,
    name: "David Chen",
    role: "CEO",
    company: "Pacific Ventures",
    avatar: "DC",
    rating: 5,
    text: "We've partnered with GLOJO for all our corporate travel needs. Their Schengen visa assistance and charter flight arrangements save us countless hours every quarter.",
  },
];

export function formatPrice(cents: bigint): string {
  if (cents === 0n) return "Custom Quote";
  const dollars = Number(cents) / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(dollars);
}

export const statusColors: Record<string, string> = {
  [Variant_cancelled_pending_completed_confirmed.pending]:
    "bg-yellow-100 text-yellow-800",
  [Variant_cancelled_pending_completed_confirmed.confirmed]:
    "bg-blue-100 text-blue-800",
  [Variant_cancelled_pending_completed_confirmed.completed]:
    "bg-green-100 text-green-800",
  [Variant_cancelled_pending_completed_confirmed.cancelled]:
    "bg-red-100 text-red-800",
};

export const paymentColors: Record<string, string> = {
  [Variant_paid_refunded_unpaid.unpaid]: "bg-orange-100 text-orange-800",
  [Variant_paid_refunded_unpaid.paid]: "bg-green-100 text-green-800",
  [Variant_paid_refunded_unpaid.refunded]: "bg-gray-100 text-gray-800",
};

export const serviceTypeLabel: Record<string, string> = {
  [Variant_passport_travel_transport_visa.travel]: "Travel Package",
  [Variant_passport_travel_transport_visa.transport]: "Transport",
  [Variant_passport_travel_transport_visa.passport]: "Passport Service",
  [Variant_passport_travel_transport_visa.visa]: "Visa Assistance",
};
