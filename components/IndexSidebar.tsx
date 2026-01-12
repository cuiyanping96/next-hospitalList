"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronRight } from "lucide-react"
import { hospitalsData } from "@/lib/hospitals-data"

interface IndexSidebarProps {
  cities: string[]
  selectedCity: string
  onCitySelect: (city: string) => void
  lang: "zh" | "en"
}

// Generate CITY_NAMES from hospitals data
const generateCityNames = () => {
  const cityMap = new Map<string, { zh: string; en: string }>()
  
  hospitalsData.forEach(hospital => {
    const { cityChineseName, cityEnglishName } = hospital
    if (cityChineseName && cityEnglishName) {
      cityMap.set(cityChineseName, {
        zh: cityChineseName,
        en: cityEnglishName
      })
    }
  })
  
  return Object.fromEntries(cityMap)
}

// Generate CITY_LETTERS from cityEnglishName first letter
const generateCityLetters = (cityNames: Record<string, { zh: string; en: string }>) => {
  const letters: Record<string, string> = {}
  
  Object.entries(cityNames).forEach(([chineseName, { en }]) => {
    if (en) {
      letters[chineseName] = en.charAt(0).toUpperCase()
    }
  })
  
  return letters
}

const CITY_NAMES = generateCityNames()
const CITY_LETTERS = generateCityLetters(CITY_NAMES)

const FIXED_CITIES = (lang: "zh" | "en") => {
  const cities = ["北京", "上海", "广州", "深圳"];
  return lang === "zh" 
    ? cities 
    : cities.map(city => CITY_NAMES[city]?.en || city);
}
const getAllLetters = (cities: string[]) => {
  return Array.from(new Set(cities.map((city) => CITY_LETTERS[city] || "")))
    .filter(Boolean)
    .sort()
}

export default function IndexSidebar({ cities, selectedCity, onCitySelect, lang }: IndexSidebarProps) {
  const [activeLetter, setActiveLetter] = useState<string | null>(null)
  const citySectionsRef = useRef<{ [key: string]: HTMLElement | null }>({})

  // Group cities by their first letter
  const citiesByLetter = cities.reduce<{ [key: string]: string[] }>((acc, city) => {
    const letter = CITY_LETTERS[city] || '#'
    if (!acc[letter]) {
      acc[letter] = []
    }
    if (!acc[letter].includes(city)) {
      acc[letter].push(city)
    }
    return acc
  }, {})

  const allLetters = Object.keys(citiesByLetter).sort()

  const handleLetterClick = (letter: string) => {
    setActiveLetter(letter)
    const section = citySectionsRef.current[letter]
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Set up intersection observer to highlight the current letter in the sidebar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const letter = entry.target.getAttribute('data-letter')
            if (letter) {
              setActiveLetter(letter)
            }
          }
        })
      },
      { threshold: 0.5 }
    )

    // Observe all city sections
    Object.values(citySectionsRef.current).forEach((section) => {
      if (section) {
        observer.observe(section)
      }
    })

    return () => observer.disconnect()
  }, [cities])

 return (
  <div className={`flex h-full ${lang === "zh" ? "w-[150px]" : "w-[170px]"} bg-white`}>
    {/* Letter Navigation - Fixed on the left */}
    <div className="w-10 flex-shrink-0 flex flex-col items-center py-3 bg-gray-50 border-r border-gray-200 overflow-y-auto">
      {allLetters.map((letter) => (
        <button
          key={letter}
          onClick={() => handleLetterClick(letter)}
          className={`w-6 h-6 flex items-center justify-center rounded-full text-xs my-0.5 ${
            activeLetter === letter 
              ? 'bg-orange-500 text-white' 
              : 'text-gray-500 hover:bg-gray-200'
          }`}
        >
          {letter}
        </button>
      ))}
    </div>

    {/* Main Content - Scrollable */}
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Common Cities Section */}
      <div className="flex-1 overflow-y-auto">

      <div className="border-b border-gray-100 bg-white">
        <div className="p-2">
          {FIXED_CITIES(lang).map((city) => (
            <button
              key={city}
              onClick={() => {
                const cityToSelect = lang === "zh" 
                  ? city 
                  : Object.entries(CITY_NAMES).find(([_, names]) => names.en === city)?.[0] || city;
                onCitySelect(cityToSelect);
              }}
              className={`flex items-center bg-orange-50 justify-between w-full px-2 py-3 text-sm ${
                selectedCity === (lang === "zh" ? city : Object.entries(CITY_NAMES).find(([_, names]) => names.en === city)?.[0] || city)
                  ? 'bg-orange-50 text-orange-500' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <span>{city}</span>
              {selectedCity === (lang === "zh" ? city : Object.entries(CITY_NAMES).find(([_, names]) => names.en === city)?.[0] || city) && (
                <ChevronRight size={16} className="text-orange-500" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* City List - Scrollable */}
        {allLetters.map((letter) => (
          <div 
            key={letter} 
            ref={el => citySectionsRef.current[letter] = el}
            data-letter={letter}
            className="px-4 py-2"
          >
            <div className="text-xs font-medium text-gray-400 px-2 py-1">{letter}</div>
            <div className="space-y-px">
              {citiesByLetter[letter]?.map((city) => (
  <button
    key={city}
    onClick={() => onCitySelect(city)}
    className={`w-full text-left px-2 py-3 text-sm ${
      selectedCity === city
        ? 'bg-orange-50 text-orange-500'
        : 'hover:bg-gray-50'
    }`}
  >
    {lang === "zh" ? city : (CITY_NAMES[city]?.en || city)}
  </button>
))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)
  }