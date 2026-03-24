import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Filter, MapPin, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { TravelPackage } from "../backend.d";
import { Variant_adventure_business_leisure_honeymoon } from "../backend.d";
import { SAMPLE_PACKAGES, formatPrice } from "../data/sampleData";
import { useTravelPackages } from "../hooks/useQueries";

const CATEGORIES = [
  { value: "all", label: "All Categories" },
  {
    value: Variant_adventure_business_leisure_honeymoon.adventure,
    label: "Adventure",
  },
  {
    value: Variant_adventure_business_leisure_honeymoon.leisure,
    label: "Leisure",
  },
  {
    value: Variant_adventure_business_leisure_honeymoon.honeymoon,
    label: "Honeymoon",
  },
  {
    value: Variant_adventure_business_leisure_honeymoon.business,
    label: "Business",
  },
];

export function TravelPackages() {
  const [category, setCategory] = useState("all");
  const { data: backendPackages, isLoading } = useTravelPackages();

  const packages: TravelPackage[] =
    backendPackages && backendPackages.length > 0
      ? backendPackages
      : SAMPLE_PACKAGES;

  const filtered =
    category === "all"
      ? packages
      : packages.filter((p) => p.category === category);

  return (
    <div>
      {/* Page Header */}
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
            Curated Experiences
          </p>
          <h1 className="hero-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Travel Packages
          </h1>
          <p className="text-gray-300 max-w-xl">
            Discover our hand-crafted international travel packages — cultural,
            adventure, honeymoon, and business.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-100 sticky top-[89px] z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Filter size={16} className="text-body-gray" />
          <span className="text-sm text-body-gray font-medium">Filter by:</span>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger
              className="w-48"
              data-ocid="packages.category_filter"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="text-xs text-body-gray ml-auto">
            {filtered.length} packages
          </span>
        </div>
      </div>

      {/* Package Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              data-ocid="packages.loading_state"
            >
              {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"].map(
                (sk) => (
                  <Skeleton key={sk} className="h-80 rounded-lg" />
                ),
              )}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20" data-ocid="packages.empty_state">
              <p className="text-body-gray text-lg">
                No packages found for this category.
              </p>
              <Button
                variant="outline"
                onClick={() => setCategory("all")}
                className="mt-4"
              >
                Clear Filter
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((pkg, idx) => (
                <motion.div
                  key={pkg.id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx % 4) * 0.08 }}
                  data-ocid={`packages.item.${idx + 1}`}
                >
                  <Card className="overflow-hidden border-0 shadow-sm hover:shadow-navy transition-all duration-300 group h-full bg-white">
                    <div className="relative overflow-hidden">
                      <img
                        src={
                          pkg.imageUrl ||
                          "/assets/generated/dest-kyoto.dim_600x400.jpg"
                        }
                        alt={pkg.destination}
                        className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <Badge className="absolute top-3 left-3 bg-navy/80 text-white border-0 capitalize text-xs">
                        {pkg.category}
                      </Badge>
                      <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs">
                        <MapPin size={11} />
                        {pkg.destination}
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-bold text-navy text-base mb-2 leading-tight">
                        {pkg.title}
                      </h3>
                      <p className="text-body-gray text-xs leading-relaxed mb-3 line-clamp-2">
                        {pkg.description}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-body-gray mb-4">
                        <span className="flex items-center gap-1">
                          <Clock size={11} /> {pkg.duration.toString()} days
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={11} /> Incl. transfers
                        </span>
                      </div>
                      {pkg.highlights?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-4">
                          {pkg.highlights.slice(0, 2).map((h) => (
                            <Badge
                              key={h}
                              variant="secondary"
                              className="text-xs py-0"
                            >
                              {h}
                            </Badge>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs text-body-gray">From</div>
                          <div className="text-navy font-bold text-lg">
                            {formatPrice(pkg.price)}
                          </div>
                        </div>
                        <Link
                          to={"/book" as string}
                          search={{ service: "travel", id: String(pkg.id) }}
                          data-ocid={`packages.book_button.${idx + 1}`}
                        >
                          <Button
                            size="sm"
                            className="bg-gold hover:bg-gold-light text-navy font-bold text-xs tracking-wider rounded-sm"
                          >
                            BOOK <ArrowRight size={12} className="ml-1" />
                          </Button>
                        </Link>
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
