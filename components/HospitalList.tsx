"use client"

import type React from "react"
import { useState, useMemo, useEffect, useRef } from "react"
import IndexSidebar from "./IndexSidebar"
import HospitalListItem from "./HospitalListItem"
import FilterModal from "./FilterModal"
import type { Hospital, FilterState } from "@/types/hospital"
import { storageManager } from "@/lib/storage"
import { getCityEnglishName } from "@/lib/cityUtils"
import { CITY_NAMES } from "@/lib/cityUtils"
import {getCityName} from "@/lib/hospitals-data"

interface HospitalListProps {
  hospitals: Hospital[]
  loading?: boolean
}

export default function HospitalList({ hospitals, loading = false }: HospitalListProps) {
  const [lang, setLang] = useState<"zh" | "en">("zh")
  const [showFilter, setShowFilter] = useState(false)
  const [selectedCity, setSelectedCity] = useState("北京")
  const [filters, setFilters] = useState<FilterState>({
    selectedCity: "北京",
    searchQuery: "",
    allDayOnly: false,
    proNetOnly: false,
    expensiveOnly: false,
    vaccineOnly: false,
    directBillingType: "",
  })
  const listContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const savedLanguage = storageManager.getLanguage()
    const savedFilters = storageManager.getFilters()

    if (savedLanguage) {
      setLang(savedLanguage)
    }

    if (savedFilters) {
      setFilters(savedFilters)
      setSelectedCity(savedFilters.selectedCity || "北京")
    }
  }, [])

  useEffect(() => {
    storageManager.saveLanguage(lang)
  }, [lang])

  useEffect(() => {
    storageManager.saveFilters(filters)
  }, [filters])

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget
    storageManager.saveScrollPosition(target.scrollTop)
  }

  useEffect(() => {
    if (!loading && listContainerRef.current) {
      const savedPosition = storageManager.getScrollPosition()
      if (savedPosition > 0) {
        setTimeout(() => {
          if (listContainerRef.current) {
            listContainerRef.current.scrollTop = savedPosition
          }
        }, 100)
      }
    }
  }, [loading, hospitals])

  const filteredHospitals = useMemo(() => {
    return hospitals.filter((hospital) => {
      const matchesSearch =
        filters.searchQuery === "" ||
        hospital.pChineseName.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        hospital.pEnglishName.toLowerCase().includes(filters.searchQuery.toLowerCase())

      const matchesCity = hospital.cityChineseName === selectedCity

      const matchesAllDay = !filters.allDayOnly || hospital.allDayFlag === "1"
      const matchesProNet = !filters.proNetOnly || hospital.proRepFlag === "1"
      const matchesExpensive = !filters.expensiveOnly || hospital.expensiveFlag === "1"
      const matchesVaccine = !filters.vaccineOnly || hospital.vaccineFlag === "1"

      let matchesBillingType = true
      if (filters.directBillingType) {
        const selectedType = filters.directBillingType
        const hospitalTypes = hospital.directBillingType.split(",")
        matchesBillingType = hospitalTypes.includes(selectedType)
      }

      return (
        matchesSearch &&
        matchesCity &&
        matchesAllDay &&
        matchesProNet &&
        matchesExpensive &&
        matchesVaccine &&
        matchesBillingType
      )
    })
  }, [hospitals, filters, selectedCity])

  const cityList = useMemo(() => {
    return Array.from(new Set(hospitals.map((h) => h.cityChineseName))).sort()
  }, [hospitals])

  // const handleCitySelect = (city: string) => {
  //   setSelectedCity(city)
  //   setFilters((prev) => ({
  //     ...prev,
  //     selectedCity: city,
  //   }))
  //   if (listContainerRef.current) {
  //     listContainerRef.current.scrollTop = 0
  //   }
  // }
  const handleCitySelect = (city: string) => {
  // If the city is in English, find the corresponding Chinese name
  const cityToSelect = Object.entries(CITY_NAMES).find(
    ([zhCity, names]) => names.en === city
  )?.[0] || city;

  setSelectedCity(cityToSelect);
  setFilters(prev => ({
    ...prev,
    selectedCity: cityToSelect,
  }));
  
  if (listContainerRef.current) {
    listContainerRef.current.scrollTop = 0;
  }
}

  return (
    <div className="flex h-screen bg-white">
      <IndexSidebar cities={cityList} selectedCity={selectedCity} onCitySelect={handleCitySelect} lang={lang} />

      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Search and Filter Bar - Fixed */}
          <div className="border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
            <div className="flex gap-3 justify-end">
              {/* Filter Button - renamed */}
              <button
                onClick={() => setShowFilter(true)}
                className="flex items-center gap-2 rounded-lg border border-blue-300 bg-blue-50 px-4 py-2 text-sm text-blue-600 hover:bg-blue-100"
              >
                {lang === "zh" ? "筛选/搜索..." : "Filter/Search..."}
              </button>

              {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === "zh" ? "en" : "zh")}
              className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              {lang === "zh" ? "中" : "EN"}
            </button>
          </div>
          </div>

          {/* Hospital List - Scrollable */}
          <div ref={listContainerRef} onScroll={handleScroll} className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <p className="text-gray-500">{lang === "zh" ? "加载中..." : "Loading..."}</p>
              </div>
            ) : filteredHospitals.length === 0 ? (
              <div className="flex items-center justify-center py-8">
                <p className="text-gray-500">{lang === "zh" ? "未找到医院" : "No hospitals found"}</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                <div key={selectedCity} id={`city-${selectedCity}`}>
                  <div className="bg-white px-6 py-4 border-b border-gray-200">
                    <div className="mb-4">
                      <h2 className="text-xl font-bold text-orange-600 mb-1">
                        {/* {lang === "zh"
                          ? `${selectedCity} (${filteredHospitals.length})`
                          : `${getCityEnglishName(selectedCity)} (${filteredHospitals.length})`} */}
                          {lang === "zh"
                            ? `${getCityName(selectedCity)?.cityChineseName} (${filteredHospitals.length})`
                            : `${getCityName(selectedCity)?.cityEnglishName} (${filteredHospitals.length})`}
                        
                      </h2>
                    </div>
                  </div>

                  <div className="bg-amber-50">
                    {filteredHospitals.map((hospital) => (
                      <HospitalListItem key={hospital.providerId} hospital={hospital} lang={lang} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="w-2 bg-gray-100"></div>
        </div>
      </div>
      
      <FilterModal
        isOpen={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={(newFilters) => {
          setFilters(newFilters)
          setShowFilter(false)
        }}
        currentFilters={filters}
        lang={lang}
        cities={cityList}
      />

    </div>
  )
}
