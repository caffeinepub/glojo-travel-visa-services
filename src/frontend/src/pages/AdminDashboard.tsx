import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CheckCircle,
  Loader2,
  Package,
  RefreshCw,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Variant_cancelled_pending_completed_confirmed } from "../backend.d";
import {
  formatPrice,
  paymentColors,
  serviceTypeLabel,
  statusColors,
} from "../data/sampleData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllBookings,
  useIsAdmin,
  useUpdateBookingStatus,
} from "../hooks/useQueries";

const STATUS_OPTIONS = [
  {
    value: Variant_cancelled_pending_completed_confirmed.pending,
    label: "Pending",
  },
  {
    value: Variant_cancelled_pending_completed_confirmed.confirmed,
    label: "Confirmed",
  },
  {
    value: Variant_cancelled_pending_completed_confirmed.completed,
    label: "Completed",
  },
  {
    value: Variant_cancelled_pending_completed_confirmed.cancelled,
    label: "Cancelled",
  },
];

function formatDate(ns: bigint): string {
  return new Date(Number(ns / 1_000_000n)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function AdminDashboard() {
  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const {
    data: bookings,
    isLoading: bookingsLoading,
    refetch,
  } = useAllBookings();
  const updateStatus = useUpdateBookingStatus();

  const handleStatusChange = async (
    id: bigint,
    status: Variant_cancelled_pending_completed_confirmed,
  ) => {
    try {
      await updateStatus.mutateAsync({ id, status });
      toast.success("Booking status updated.");
    } catch {
      toast.error("Failed to update status.");
    }
  };

  if (!identity) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-body-gray">
          Please log in to access the admin dashboard.
        </p>
      </div>
    );
  }

  if (isAdminLoading) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center"
        data-ocid="admin.loading_state"
      >
        <Loader2 size={32} className="animate-spin text-navy" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-navy mb-2">Access Denied</h2>
          <p className="text-body-gray">You don't have admin privileges.</p>
        </div>
      </div>
    );
  }

  const stats = [
    {
      icon: Users,
      label: "Total Bookings",
      value: bookings?.length ?? 0,
      color: "bg-blue-50 text-blue-700",
    },
    {
      icon: CheckCircle,
      label: "Confirmed",
      value:
        bookings?.filter(
          (b) =>
            b.status ===
            Variant_cancelled_pending_completed_confirmed.confirmed,
        ).length ?? 0,
      color: "bg-green-50 text-green-700",
    },
    {
      icon: TrendingUp,
      label: "Completed",
      value:
        bookings?.filter(
          (b) =>
            b.status ===
            Variant_cancelled_pending_completed_confirmed.completed,
        ).length ?? 0,
      color: "bg-purple-50 text-purple-700",
    },
    {
      icon: Package,
      label: "Total Revenue",
      value: bookings
        ? formatPrice(bookings.reduce((sum, b) => sum + b.totalAmount, 0n))
        : "$0",
      color: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div>
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="hero-display text-4xl font-bold text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-300">Manage bookings, services, and users.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(({ icon: Icon, label, value, color }, idx) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
            >
              <Card className="border-0 shadow-sm">
                <CardContent className="p-5">
                  <div
                    className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-3`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="text-2xl font-bold text-navy">{value}</div>
                  <div className="text-body-gray text-sm">{label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bookings Table */}
        <Card className="border-0 shadow-sm" data-ocid="admin.bookings_table">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-navy">All Bookings</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              data-ocid="admin.refresh_button"
            >
              <RefreshCw size={14} className="mr-1" /> Refresh
            </Button>
          </CardHeader>
          <CardContent>
            {bookingsLoading ? (
              <div className="space-y-2">
                {["sk1", "sk2", "sk3", "sk4", "sk5"].map((sk) => (
                  <Skeleton key={sk} className="h-12" />
                ))}
              </div>
            ) : !bookings || bookings.length === 0 ? (
              <div className="text-center py-10" data-ocid="admin.empty_state">
                <p className="text-body-gray">No bookings found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table data-ocid="admin.table">
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking, idx) => (
                      <TableRow
                        key={booking.id.toString()}
                        data-ocid={`admin.row.${idx + 1}`}
                      >
                        <TableCell className="font-mono text-xs">
                          #{booking.id.toString()}
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-navy text-sm">
                            {booking.customerName}
                          </div>
                          <div className="text-xs text-body-gray">
                            {booking.customerEmail}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">
                            {serviceTypeLabel[booking.serviceType] ||
                              booking.serviceType}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-semibold text-navy">
                          {formatPrice(booking.totalAmount)}
                        </TableCell>
                        <TableCell className="text-xs text-body-gray">
                          {formatDate(booking.createdAt)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={`text-xs ${paymentColors[booking.paymentStatus] || ""}`}
                          >
                            {booking.paymentStatus}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={`text-xs ${statusColors[booking.status] || ""}`}
                          >
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={booking.status}
                            onValueChange={(val) =>
                              handleStatusChange(
                                booking.id,
                                val as Variant_cancelled_pending_completed_confirmed,
                              )
                            }
                          >
                            <SelectTrigger
                              className="w-32 h-8 text-xs"
                              data-ocid={`admin.status_select.${idx + 1}`}
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {STATUS_OPTIONS.map((opt) => (
                                <SelectItem
                                  key={opt.value}
                                  value={opt.value}
                                  className="text-xs"
                                >
                                  {opt.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
