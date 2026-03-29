"use client"

import { useState, useCallback, useEffect } from "react"

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load favorites from localStorage on initial render
  useEffect(() => {
    const loadFavorites = () => {
      try {
        const storedFavorites = localStorage.getItem("propertyFavorites")
        if (storedFavorites) {
          setFavorites(JSON.parse(storedFavorites))
        }
      } catch (error) {
        console.error("Error loading favorites:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadFavorites()
  }, [])

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem("propertyFavorites", JSON.stringify(favorites))
      } catch (error) {
        console.error("Error saving favorites:", error)
      }
    }
  }, [favorites, isLoading])

  // Function to fetch favorites (simulated for now)
  const fetchFavorites = useCallback(() => {
    // In a real app, this might fetch from an API
    try {
      const storedFavorites = localStorage.getItem("propertyFavorites")
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites))
      }
    } catch (error) {
      console.error("Error fetching favorites:", error)
    }
  }, [])

  // Toggle a property in favorites
  const toggleFavorite = useCallback((propertyId: string) => {
    setFavorites((prevFavorites) => {
      if (prevFavorites.includes(propertyId)) {
        return prevFavorites.filter((id) => id !== propertyId)
      } else {
        return [...prevFavorites, propertyId]
      }
    })
  }, [])

  // Check if a property is in favorites
  const isFavorite = useCallback(
    (propertyId: string) => {
      return favorites.includes(propertyId)
    },
    [favorites],
  )

  return {
    favorites,
    isLoading,
    fetchFavorites,
    toggleFavorite,
    isFavorite,
  }
}
