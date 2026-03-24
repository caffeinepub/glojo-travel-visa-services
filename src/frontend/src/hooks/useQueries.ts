import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  Booking,
  PassportService,
  TransportService,
  TravelPackage,
  Variant_cancelled_pending_completed_confirmed,
  VisaService,
} from "../backend.d";
import { useActor } from "./useActor";

export function useTravelPackages() {
  const { actor, isFetching } = useActor();
  return useQuery<TravelPackage[]>({
    queryKey: ["travelPackages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTravelPackages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTransportServices() {
  const { actor, isFetching } = useActor();
  return useQuery<TransportService[]>({
    queryKey: ["transportServices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransportServices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePassportServices() {
  const { actor, isFetching } = useActor();
  return useQuery<PassportService[]>({
    queryKey: ["passportServices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPassportServices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useVisaServices() {
  const { actor, isFetching } = useActor();
  return useQuery<VisaService[]>({
    queryKey: ["visaServices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getVisaServices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyBookings() {
  const { actor, isFetching } = useActor();
  return useQuery<Booking[]>({
    queryKey: ["myBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllBookings() {
  const { actor, isFetching } = useActor();
  return useQuery<Booking[]>({
    queryKey: ["allBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsStripeConfigured() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["stripeConfigured"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isStripeConfigured();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateBookingStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: bigint;
      status: Variant_cancelled_pending_completed_confirmed;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateBookingStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allBookings"] });
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
    },
  });
}

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (booking: Booking) => {
      if (!actor) throw new Error("Not connected");
      return actor.createBooking(booking);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
    },
  });
}

export function useCreateCheckoutSession() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      items,
      successUrl,
      cancelUrl,
    }: {
      items: Array<{
        productName: string;
        currency: string;
        quantity: bigint;
        priceInCents: bigint;
        productDescription: string;
      }>;
      successUrl: string;
      cancelUrl: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createCheckoutSession(items, successUrl, cancelUrl);
    },
  });
}

export function useDeleteTravelPackage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteTravelPackage(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["travelPackages"] });
    },
  });
}

export function useAddTravelPackage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (pkg: TravelPackage) => {
      if (!actor) throw new Error("Not connected");
      return actor.addTravelPackage(pkg);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["travelPackages"] });
    },
  });
}
