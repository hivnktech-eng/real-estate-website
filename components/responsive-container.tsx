"use client"

import type React from "react"
import { cn } from "@/lib/utils"

interface ResponsiveContainerProps {
  children: React.ReactNode
  className?: string
  as?: React.ElementType
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "full"
  padding?: "none" | "sm" | "md" | "lg"
}

const maxWidthMap = {
  xs: "max-w-xs",
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  full: "max-w-full",
}

const paddingMap = {
  none: "px-0",
  sm: "px-4",
  md: "px-6",
  lg: "px-8",
}

export function ResponsiveContainer({
  children,
  className,
  as: Component = "div",
  maxWidth = "2xl",
  padding = "md",
}: ResponsiveContainerProps) {
  return (
    <Component className={cn("mx-auto w-full", maxWidthMap[maxWidth], paddingMap[padding], className)}>
      {children}
    </Component>
  )
}
