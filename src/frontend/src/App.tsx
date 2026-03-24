import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Layout } from "./components/layout/Layout";
import { AdminDashboard } from "./pages/AdminDashboard";
import { BookingFlow } from "./pages/BookingFlow";
import { Contact } from "./pages/Contact";
import { Corporate } from "./pages/Corporate";
import { Home } from "./pages/Home";
import { MyBookings } from "./pages/MyBookings";
import { PassportServices } from "./pages/PassportServices";
import { TransportBookings } from "./pages/TransportBookings";
import { TravelPackages } from "./pages/TravelPackages";
import { VisaAssistance } from "./pages/VisaAssistance";

const rootRoute = createRootRoute({
  component: () => <Layout />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const travelPackagesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/travel-packages",
  component: TravelPackages,
});

const transportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/transport",
  component: TransportBookings,
});

const passportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/passport",
  component: PassportServices,
});

const visaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/visa",
  component: VisaAssistance,
});

const bookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/book",
  component: BookingFlow,
});

const myBookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/my-bookings",
  component: MyBookings,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminDashboard,
});

const corporateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/corporate",
  component: Corporate,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  travelPackagesRoute,
  transportRoute,
  passportRoute,
  visaRoute,
  bookRoute,
  myBookingsRoute,
  adminRoute,
  corporateRoute,
  contactRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
