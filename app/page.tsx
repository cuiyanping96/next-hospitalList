"use client"

import { useState, useEffect } from "react"
import HospitalList from "@/components/HospitalList"
import type { Hospital } from "@/types/hospital"
import { hospitalsData } from "@/lib/hospitals-data"

export default function Home() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      setHospitals(hospitalsData as Hospital[])
    } catch (error) {
      console.error("Failed to load hospitals:", error)
      setHospitals([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  return (
    <main className="min-h-screen bg-gray-50">
      <HospitalList hospitals={hospitals} loading={isLoading} />
    </main>
  )
}
