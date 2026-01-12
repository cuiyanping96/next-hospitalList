"use client"

import type { FilterState } from "@/types/hospital"

const STORAGE_KEYS = {
  FILTERS: "hospital-list-filters",
  SCROLL_POSITION: "hospital-list-scroll-position",
  LANGUAGE: "hospital-list-language",
  SELECTED_CITY: "hospital-list-selected-city",
}

export const storageManager = {
  // Filter persistence
  saveFilters(filters: FilterState) {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.FILTERS, JSON.stringify(filters))
    }
  },

  getFilters(): FilterState | null {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEYS.FILTERS)
      return stored ? JSON.parse(stored) : null
    }
    return null
  },

  clearFilters() {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.FILTERS)
    }
  },

  // Scroll position persistence
  saveScrollPosition(position: number) {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(STORAGE_KEYS.SCROLL_POSITION, String(position))
    }
  },

  getScrollPosition(): number {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem(STORAGE_KEYS.SCROLL_POSITION)
      return stored ? Number.parseInt(stored, 10) : 0
    }
    return 0
  },

  clearScrollPosition() {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(STORAGE_KEYS.SCROLL_POSITION)
    }
  },

  // Language preference
  saveLanguage(lang: "zh" | "en") {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang)
    }
  },

  getLanguage(): "zh" | "en" | null {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEYS.LANGUAGE)
      return (stored as "zh" | "en") || null
    }
    return null
  },

  // Selected city
  saveSelectedCity(city: string) {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.SELECTED_CITY, city)
    }
  },

  getSelectedCity(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(STORAGE_KEYS.SELECTED_CITY)
    }
    return null
  },
}
