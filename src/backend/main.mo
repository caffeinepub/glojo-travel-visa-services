import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Time "mo:core/Time";
import List "mo:core/List";
import OutCall "http-outcalls/outcall";
import Stripe "stripe/stripe";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  module TravelPackage {
    public func compareByTitle(a : TravelPackage, b : TravelPackage) : Order.Order {
      Text.compare(a.title, b.title);
    };
  };

  public type TravelPackage = {
    id : Nat;
    title : Text;
    destination : Text;
    description : Text;
    duration : Nat;
    price : Nat;
    category : {
      #leisure;
      #adventure;
      #business;
      #honeymoon;
    };
    imageUrl : Text;
    highlights : [Text];
    isAvailable : Bool;
  };

  module TransportService {
    public func compareByTitle(a : TransportService, b : TransportService) : Order.Order {
      Text.compare(a.title, b.title);
    };
  };

  public type TransportService = {
    id : Nat;
    title : Text;
    serviceType : {
      #airportTransfer;
      #carHire;
      #charterFlight;
      #groupTransport;
    };
    description : Text;
    price : Nat;
    isAvailable : Bool;
  };

  module PassportService {
    public func compareByTitle(a : PassportService, b : PassportService) : Order.Order {
      Text.compare(a.title, b.title);
    };
  };

  public type PassportService = {
    id : Nat;
    title : Text;
    processingType : {
      #standard;
      #express;
      #emergency;
    };
    processingDays : Nat;
    price : Nat;
    description : Text;
    requirements : [Text];
  };

  module VisaService {
    public func compareByCountry(a : VisaService, b : VisaService) : Order.Order {
      Text.compare(a.country, b.country);
    };
  };

  public type VisaService = {
    id : Nat;
    title : Text;
    country : Text;
    visaType : {
      #tourist;
      #business;
      #student;
      #transit;
      #workPermit;
    };
    fee : Nat;
    processingDays : Nat;
    description : Text;
    requirements : [Text];
  };

  module Booking {
    public func compareByCreatedAt(a : Booking, b : Booking) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  public type Booking = {
    id : Nat;
    userId : Principal;
    serviceType : {
      #travel;
      #transport;
      #passport;
      #visa;
    };
    serviceId : Nat;
    customerName : Text;
    customerEmail : Text;
    customerPhone : Text;
    travelDate : ?Time.Time;
    numTravelers : ?Nat;
    totalAmount : Nat;
    status : {
      #pending;
      #confirmed;
      #cancelled;
      #completed;
    };
    paymentStatus : {
      #unpaid;
      #paid;
      #refunded;
    };
    stripeSessionId : ?Text;
    notes : Text;
    createdAt : Time.Time;
  };

  // State
  let travelPackages = Map.empty<Nat, TravelPackage>();
  let transportServices = Map.empty<Nat, TransportService>();
  let passportServices = Map.empty<Nat, PassportService>();
  let visaServices = Map.empty<Nat, VisaService>();
  let bookings = Map.empty<Nat, Booking>();

  var nextTravelPackageId = 1;
  var nextTransportServiceId = 1;
  var nextPassportServiceId = 1;
  var nextVisaServiceId = 1;
  var nextBookingId = 1;

  // Stripe config
  var stripeConfig : ?Stripe.StripeConfiguration = null;

  // Include authorization system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Travel Packages
  public query func getTravelPackages() : async [TravelPackage] {
    travelPackages.values().toArray().sort(TravelPackage.compareByTitle);
  };

  public shared ({ caller }) func getTravelPackageById(id : Nat) : async TravelPackage {
    switch (travelPackages.get(id)) {
      case (null) { Runtime.trap("Travel package not found") };
      case (?pkg) { pkg };
    };
  };

  public shared ({ caller }) func addTravelPackage(t : TravelPackage) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add travel packages");
    };
    let id = nextTravelPackageId;
    nextTravelPackageId += 1;
    let newPackage : TravelPackage = {
      t with
      id;
    };
    travelPackages.add(id, newPackage);
    id;
  };

  public shared ({ caller }) func updateTravelPackage(pkg : TravelPackage) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update travel packages");
    };
    if (not travelPackages.containsKey(pkg.id)) {
      Runtime.trap("Travel package not found, can not update");
    };
    travelPackages.add(pkg.id, pkg);
  };

  public shared ({ caller }) func deleteTravelPackage(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete travel packages");
    };
    if (not travelPackages.containsKey(id)) {
      Runtime.trap("Travel package not found, can not delete");
    };
    travelPackages.remove(id);
  };

  // Transport Services
  public query func getTransportServices() : async [TransportService] {
    transportServices.values().toArray().sort(TransportService.compareByTitle);
  };

  public shared ({ caller }) func getTransportServiceById(id : Nat) : async TransportService {
    switch (transportServices.get(id)) {
      case (null) { Runtime.trap("Transport service not found") };
      case (?s) { s };
    };
  };

  public shared ({ caller }) func addTransportService(s : TransportService) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add transport service");
    };
    let id = nextTransportServiceId;
    nextTransportServiceId += 1;
    let newService : TransportService = {
      s with
      id;
    };
    transportServices.add(id, newService);
    id;
  };

  public shared ({ caller }) func updateTransportService(s : TransportService) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update transport service");
    };
    if (not transportServices.containsKey(s.id)) {
      Runtime.trap("Transport service not found, can not update");
    };
    transportServices.add(s.id, s);
  };

  public shared ({ caller }) func deleteTransportService(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete transport service");
    };
    if (not transportServices.containsKey(id)) {
      Runtime.trap("Transport service not found, can not delete");
    };
    transportServices.remove(id);
  };

  // Passport Services
  public query func getPassportServices() : async [PassportService] {
    passportServices.values().toArray().sort(PassportService.compareByTitle);
  };

  public shared ({ caller }) func getPassportServiceById(id : Nat) : async PassportService {
    switch (passportServices.get(id)) {
      case (null) { Runtime.trap("Passport service not found") };
      case (?s) { s };
    };
  };

  public shared ({ caller }) func addPassportService(s : PassportService) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add passport service");
    };
    let id = nextPassportServiceId;
    nextPassportServiceId += 1;
    let newService : PassportService = {
      s with
      id;
    };
    passportServices.add(id, newService);
    id;
  };

  public shared ({ caller }) func updatePassportService(s : PassportService) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update passport service");
    };
    if (not passportServices.containsKey(s.id)) {
      Runtime.trap("Passport service not found, can not update");
    };
    passportServices.add(s.id, s);
  };

  public shared ({ caller }) func deletePassportService(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete passport service");
    };
    if (not passportServices.containsKey(id)) {
      Runtime.trap("Passport service not found, can not delete");
    };
    passportServices.remove(id);
  };

  // Visa Services
  public query func getVisaServices() : async [VisaService] {
    visaServices.values().toArray().sort(VisaService.compareByCountry);
  };

  public shared ({ caller }) func getVisaServiceById(id : Nat) : async VisaService {
    switch (visaServices.get(id)) {
      case (null) { Runtime.trap("Visa service not found") };
      case (?s) { s };
    };
  };

  public shared ({ caller }) func addVisaService(s : VisaService) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add visa service");
    };
    let id = nextVisaServiceId;
    nextVisaServiceId += 1;
    let newService : VisaService = {
      s with
      id;
    };
    visaServices.add(id, newService);
    id;
  };

  public shared ({ caller }) func updateVisaService(s : VisaService) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update visa service");
    };
    if (not visaServices.containsKey(s.id)) {
      Runtime.trap("Visa service not found, can not update");
    };
    visaServices.add(s.id, s);
  };

  public shared ({ caller }) func deleteVisaService(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete visa service");
    };
    if (not visaServices.containsKey(id)) {
      Runtime.trap("Visa service not found, can not delete");
    };
    visaServices.remove(id);
  };

  // Bookings
  public query ({ caller }) func getBookings() : async [Booking] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can get all bookings");
    };
    bookings.values().toArray().sort(Booking.compareByCreatedAt);
  };

  public query ({ caller }) func getMyBookings() : async [Booking] {
    bookings.values().toArray().filter(func(booking) { booking.userId == caller }).sort(Booking.compareByCreatedAt);
  };

  public shared ({ caller }) func getBookingById(id : Nat) : async Booking {
    switch (bookings.get(id)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        if (booking.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only owner or admin can view this booking");
        };
        booking;
      };
    };
  };

  public shared ({ caller }) func createBooking(b : Booking) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only user can create bookings");
    };

    let id = nextBookingId;
    nextBookingId += 1;
    let newBooking : Booking = {
      b with
      id;
      userId = caller;
      createdAt = Time.now();
      status = #pending;
      paymentStatus = #unpaid;
    };
    bookings.add(id, newBooking);
    id;
  };

  public shared ({ caller }) func updateBooking(b : Booking) : async () {
    switch (bookings.get(b.id)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        if (booking.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only owner or admin can update this booking");
        };
        bookings.add(b.id, b);
      };
    };
  };

  public shared ({ caller }) func updateBookingStatus(bookingId : Nat, status : { #pending; #confirmed; #cancelled; #completed }) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can update booking status");
    };
    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        let updatedBooking : Booking = {
          booking with
          status;
        };
        bookings.add(bookingId, updatedBooking);
      };
    };
  };

  // Stripe payment integration
  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    let config = getStripeConfiguration();
    await Stripe.createCheckoutSession(config, caller, items, successUrl, cancelUrl, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public query func isStripeConfigured() : async Bool {
    switch (stripeConfig) {
      case (null) { false };
      case (_) { true };
    };
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin can configure Stripe settings");
    };
    stripeConfig := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };
};
