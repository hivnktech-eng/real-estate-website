"use client"

import { useState } from "react"
import Image from "next/image"

import { cn } from "@/lib/utils"

interface PropertyGalleryProps {
  images: string[]
}

export function PropertyGallery({ images }: PropertyGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="space-y-4">
      <div className="relative aspect-video overflow-hidden rounded-lg">
        <Image
          src={images[selectedImage] || "/placeholder.svg"}
          alt="Property"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="flex space-x-2 overflow-auto pb-2">
        {images.map((image, index) => (
          <button
            key={index}
            className={cn(
              "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md transition-all",
              selectedImage === index ? "ring-2 ring-primary ring-offset-2" : "opacity-70 hover:opacity-100",
            )}
            onClick={() => setSelectedImage(index)}
          >
            <Image src={image || "/placeholder.svg"} alt={`Property view ${index + 1}`} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
