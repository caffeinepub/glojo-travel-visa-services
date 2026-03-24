import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TravelPackage {
    id: bigint;
    title: string;
    destination: string;
    duration: bigint;
    isAvailable: boolean;
    description: string;
    highlights: Array<string>;
    imageUrl: string;
    category: Variant_adventure_business_leisure_honeymoon;
    price: bigint;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Time = bigint;
export interface TransportService {
    id: bigint;
    title: string;
    serviceType: Variant_charterFlight_carHire_groupTransport_airportTransfer;
    isAvailable: boolean;
    description: string;
    price: bigint;
}
export interface VisaService {
    id: bigint;
    fee: bigint;
    title: string;
    country: string;
    description: string;
    processingDays: bigint;
    visaType: Variant_workPermit_transit_business_student_tourist;
    requirements: Array<string>;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface PassportService {
    id: bigint;
    title: string;
    description: string;
    processingDays: bigint;
    processingType: Variant_emergency_express_standard;
    price: bigint;
    requirements: Array<string>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface Booking {
    id: bigint;
    customerName: string;
    status: Variant_cancelled_pending_completed_confirmed;
    serviceType: Variant_passport_travel_transport_visa;
    numTravelers?: bigint;
    paymentStatus: Variant_paid_refunded_unpaid;
    customerPhone: string;
    userId: Principal;
    createdAt: Time;
    totalAmount: bigint;
    notes: string;
    travelDate?: Time;
    serviceId: bigint;
    stripeSessionId?: string;
    customerEmail: string;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_adventure_business_leisure_honeymoon {
    adventure = "adventure",
    business = "business",
    leisure = "leisure",
    honeymoon = "honeymoon"
}
export enum Variant_cancelled_pending_completed_confirmed {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed"
}
export enum Variant_charterFlight_carHire_groupTransport_airportTransfer {
    charterFlight = "charterFlight",
    carHire = "carHire",
    groupTransport = "groupTransport",
    airportTransfer = "airportTransfer"
}
export enum Variant_emergency_express_standard {
    emergency = "emergency",
    express = "express",
    standard = "standard"
}
export enum Variant_paid_refunded_unpaid {
    paid = "paid",
    refunded = "refunded",
    unpaid = "unpaid"
}
export enum Variant_passport_travel_transport_visa {
    passport = "passport",
    travel = "travel",
    transport = "transport",
    visa = "visa"
}
export enum Variant_workPermit_transit_business_student_tourist {
    workPermit = "workPermit",
    transit = "transit",
    business = "business",
    student = "student",
    tourist = "tourist"
}
export interface backendInterface {
    addPassportService(s: PassportService): Promise<bigint>;
    addTransportService(s: TransportService): Promise<bigint>;
    addTravelPackage(t: TravelPackage): Promise<bigint>;
    addVisaService(s: VisaService): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBooking(b: Booking): Promise<bigint>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    deletePassportService(id: bigint): Promise<void>;
    deleteTransportService(id: bigint): Promise<void>;
    deleteTravelPackage(id: bigint): Promise<void>;
    deleteVisaService(id: bigint): Promise<void>;
    getBookingById(id: bigint): Promise<Booking>;
    getBookings(): Promise<Array<Booking>>;
    getCallerUserRole(): Promise<UserRole>;
    getMyBookings(): Promise<Array<Booking>>;
    getPassportServiceById(id: bigint): Promise<PassportService>;
    getPassportServices(): Promise<Array<PassportService>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getTransportServiceById(id: bigint): Promise<TransportService>;
    getTransportServices(): Promise<Array<TransportService>>;
    getTravelPackageById(id: bigint): Promise<TravelPackage>;
    getTravelPackages(): Promise<Array<TravelPackage>>;
    getVisaServiceById(id: bigint): Promise<VisaService>;
    getVisaServices(): Promise<Array<VisaService>>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateBooking(b: Booking): Promise<void>;
    updateBookingStatus(bookingId: bigint, status: Variant_cancelled_pending_completed_confirmed): Promise<void>;
    updatePassportService(s: PassportService): Promise<void>;
    updateTransportService(s: TransportService): Promise<void>;
    updateTravelPackage(pkg: TravelPackage): Promise<void>;
    updateVisaService(s: VisaService): Promise<void>;
}
