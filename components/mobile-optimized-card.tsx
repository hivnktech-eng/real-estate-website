"use client"

import type React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface MobileOptimizedCardProps {
  children: React.ReactNode
  className?: string
  headerClassName?: string
  contentClassName?: string
  footerClassName?: string
  title?: React.ReactNode
  description?: React.ReactNode
  footer?: React.ReactNode
  animate?: boolean
  index?: number
}

export function MobileOptimizedCard({
  children,
  className,
  headerClassName,
  contentClassName,
  footerClassName,
  title,
  description,
  footer,
  animate = true,
  index = 0,
}: MobileOptimizedCardProps) {
  const cardContent = (
    <>
      {(title || description) && (
        <CardHeader className={cn("p-4 sm:p-6", headerClassName)}>
          {title && <CardTitle className="text-xl font-heading">{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
      )}
      <CardContent className={cn("p-4 sm:p-6 pt-0", contentClassName)}>{children}</CardContent>
      {footer && <CardFooter className={cn("p-4 sm:p-6 pt-0", footerClassName)}>{footer}</CardFooter>}
    </>
  )

  if (!animate) {
    return <Card className={cn("glass-card border-gold/20 overflow-hidden", className)}>{cardContent}</Card>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card className={cn("glass-card border-gold/20 overflow-hidden h-full", className)}>{cardContent}</Card>
    </motion.div>
  )
}
