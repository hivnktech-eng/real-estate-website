"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Homeowner in Satellite",
    content:
      "We couldn't be happier with our new home from Priveda Estates. The attention to detail and quality of construction exceeded our expectations. The virtual tour helped us visualize the space before making our decision.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Property Investor",
    content:
      "I've invested in multiple properties from Priveda Estates, and they consistently deliver exceptional quality. The 3D visualization tools made it easy to evaluate the properties remotely.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "First-time Buyer in Ahmedabad",
    content:
      "As a first-time homebuyer, I appreciated the detailed measurements and interactive walkthrough. It helped me understand the layout and make informed decisions about furniture placement.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    rating: 4,
  },
  {
    id: 4,
    name: "Rajesh Patel",
    role: "Business Owner",
    content:
      "The commercial property I purchased in Prahlad Nagar has been perfect for my business. The team at Priveda Estates understood my requirements and found the ideal location with excellent connectivity.",
    avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
]

export function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="mb-12 text-center">
        <motion.h2
          className="mb-3 text-3xl font-bold tracking-tight md:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          What Our Clients Say
        </motion.h2>
        <motion.p
          className="mx-auto max-w-2xl text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Hear from homeowners and investors who have experienced our quality and service
        </motion.p>
      </div>

      <Carousel className="mx-auto max-w-5xl" onSelect={(index) => setActiveIndex(index)}>
        <CarouselContent>
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={testimonial.id} className="md:basis-1/1 lg:basis-1/1">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-none shadow-lg">
                  <CardContent className="flex flex-col items-center p-8 text-center">
                    <div className="relative mb-6 h-24 w-24 overflow-hidden rounded-full border-4 border-primary/20">
                      <Image
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${i < testimonial.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <blockquote className="mb-6 text-lg italic">"{testimonial.content}"</blockquote>
                    <div>
                      <p className="font-semibold text-lg">{testimonial.name}</p>
                      <p className="text-sm text-primary">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute -bottom-12 left-0 right-0 flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === activeIndex ? "bg-primary w-8" : "bg-primary/30 w-2 hover:bg-primary/50"
              }`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <CarouselPrevious className="left-0 lg:-left-12" />
        <CarouselNext className="right-0 lg:-right-12" />
      </Carousel>
    </section>
  )
}
