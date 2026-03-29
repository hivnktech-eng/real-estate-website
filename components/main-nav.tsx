"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Building, Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function MainNav() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const routes = [
    {
      href: "/properties",
      label: "Properties",
      active: pathname === "/properties" || pathname.startsWith("/properties/"),
    },
    {
      href: "/about",
      label: "About",
      active: pathname === "/about",
    },
    {
      href: "/contact",
      label: "Contact",
      active: pathname === "/contact",
    },
  ]

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{
          scaleX: scrolled ? 1 : 0, // Simplified for now, will enhance in app/page.tsx if needed
          transition: "scaleX 0.2s linear",
        }}
      />
      <div
        className={cn(
          "fixed top-0 left-0 right-0 w-full flex transition-all duration-500 z-50",
          scrolled ? "h-16 glass-nav" : "h-20 bg-transparent",
        )}
      >
        <div className="container mx-auto flex h-full items-center justify-between px-4 md:px-8 lg:px-12">
      <Link href="/" className="flex items-center gap-2 group">
        <Building className="h-6 w-6 sm:h-7 sm:w-7 text-[#ddd9ce] transition-transform group-hover:scale-110" />
        <span className="font-heading font-bold text-lg sm:text-xl tracking-wide text-[#ddd9ce]">Priveda</span>
      </Link>

      <nav className="hidden md:flex md:gap-8 lg:gap-12">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              "relative text-sm font-medium transition-all hover:text-[#ddd9ce] py-1",
              route.active
                ? "text-[#ddd9ce] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#ddd9ce]"
                : "text-[#ddd9ce]/70",
            )}
          >
            {route.label}
          </Link>
        ))}
      </nav>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="md:hidden border-[#ddd9ce]/30 hover:bg-[#ddd9ce]/10 bg-transparent"
          >
            <Menu className="h-5 w-5 sm:h-6 sm:w-6 text-[#ddd9ce]" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="bg-[#3c2415] border-r border-[#ddd9ce]/20 w-[85vw] max-w-[300px]">
          <div className="flex items-center gap-2">
            <Building className="h-6 w-6 text-[#ddd9ce]" />
            <span className="font-heading font-bold text-xl text-[#ddd9ce]">Priveda</span>
          </div>

          <nav className="mt-8 flex flex-col gap-4">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium transition-colors hover:text-[#ddd9ce] py-2 border-b border-[#ddd9ce]/10",
                  route.active ? "text-[#ddd9ce]" : "text-[#ddd9ce]/70",
                )}
              >
                {route.label}
              </Link>
            ))}
          </nav>

          <div className="absolute bottom-8 left-6 right-6">
            <p className="text-xs text-[#ddd9ce]/60">© {new Date().getFullYear()} Priveda. All rights reserved.</p>
          </div>
        </SheetContent>
      </Sheet>
        </div>
      </div>
    </>
  )
}
