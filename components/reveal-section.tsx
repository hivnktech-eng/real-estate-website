"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, ReactNode } from "react"

interface RevealSectionProps {
  children: ReactNode
  className?: string
  parallax?: boolean
}

export function RevealSection({ children, className, parallax = false }: RevealSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], parallax ? ["-10%", "10%"] : ["0%", "0%"])

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ 
        duration: 0.8, 
        ease: [0.23, 1, 0.32, 1], // easeOutQuint
      }}
      className={className}
    >
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </motion.section>
  )
}
