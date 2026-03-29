import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Building } from "lucide-react"
import { Suspense } from "react"

import { Button } from "@/components/ui/button"
import { PropertyFilters } from "@/components/property-filters"
import { PropertyGrid } from "@/components/property-grid"
import { Skeleton } from "@/components/ui/skeleton"

export const metadata: Metadata = {
  title: "Properties | Priveda Estates",
  description: "Browse our collection of premium properties built with quality and precision",
}

function FiltersLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  )
}

export default function PropertiesPage() {
  return (
    <div className="min-h-screen">

      {/* ── Hero banner with nav clearance ── */}
      <div className="relative bg-primary pt-24 pb-12 px-8">
        {/* subtle grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 39px,rgba(221,217,206,.6) 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,rgba(221,217,206,.6) 40px)",
          }}
        />
        {/* decorative circles */}
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-foreground/5" />
        <div className="absolute right-8 bottom-4 h-32 w-32 rounded-full bg-primary-foreground/5" />

        <div className="relative z-10 container mx-auto">
          {/* ✅ Back to Home — now visible on dark background, above the content */}
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="mb-6 text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/10"
          >
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>

          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10">
              <Building className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground/80">
              All Listings
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-primary-foreground md:text-5xl">
            Our Properties
          </h1>
          <p className="mt-3 max-w-xl text-primary-foreground/60">
            Browse our exclusive collection of premium properties built with quality and precision
          </p>
        </div>
      </div>

      {/* ── Filters + Grid ── */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-8 md:grid-cols-[280px_1fr]">
          <aside>
            <Suspense fallback={<FiltersLoading />}>
              <PropertyFilters />
            </Suspense>
          </aside>
          <main>
            <PropertyGrid />
          </main>
        </div>
      </div>
    </div>
  )
}
