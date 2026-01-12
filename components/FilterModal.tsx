"use client"

import { useState, useEffect } from "react"
import { X, RotateCcw, Clock, Heart, DollarSign, Syringe } from "lucide-react"
import type { FilterState } from "@/types/hospital"

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void
  onApply: (filters: FilterState) => void
  currentFilters: FilterState
  lang: "zh" | "en"
}

export default function FilterModal({ isOpen, onClose, onApply, currentFilters, lang }: FilterModalProps) {
  const [filters, setFilters] = useState<FilterState>(currentFilters)

  useEffect(() => {
    setFilters(currentFilters)
  }, [isOpen, currentFilters])

  if (!isOpen) return null

  const handleApply = () => {
    onApply(filters)
    onClose()
  }

  const handleReset = () => {
    const emptyFilters: FilterState = {
      selectedCity: filters.selectedCity,
      searchQuery: "",
      allDayOnly: false,
      proNetOnly: false,
      expensiveOnly: false,
      vaccineOnly: false,
      directBillingType: "",
    }
    setFilters(emptyFilters)
    onApply(emptyFilters)
  }

  const activeFilterCount = [
    filters.searchQuery,
    filters.directBillingType,
    filters.allDayOnly,
    filters.proNetOnly,
    filters.expensiveOnly,
    filters.vaccineOnly,
  ].filter(Boolean).length

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="w-full bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-gray-900">{lang === "zh" ? "搜索和过滤" : "Search & Filter"}</h2>
            {activeFilterCount > 0 && (
              <span className="px-2.5 py-0.5 bg-orange-500 text-white text-xs font-bold rounded-full">
                {activeFilterCount}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Search Input */}
          <div>
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <div className="w-full">
                  <label className="block text-xs font-semibold mb-1 text-gray-600">
                    {lang === "zh" ? "搜索医院" : "Search Hospitals"}
                  </label>
                  <input
                    type="text"
                    placeholder={lang === "zh" ? "输入医院名称搜索" : "Search by hospital name"}
                    value={filters.searchQuery}
                    onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-semibold mb-1 text-gray-600">
                  {lang === "zh" ? "直付类型" : "Billing Type"}
                </label>
                <select
                  value={filters.directBillingType || ""}
                  onChange={(e) => setFilters({ ...filters, directBillingType: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                >
                  <option value="">{lang === "zh" ? "请选择 Please Select" : "Please Select"}</option>
                  <option value="1">{lang === "zh" ? "住院 Inpatient" : "Inpatient"}</option>
                  <option value="2">{lang === "zh" ? "门诊 Outpatient" : "Outpatient"}</option>
                </select>
              </div>
            </div>
          </div>

          {/* Hospital Attributes */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              {lang === "zh" ? "医院属性" : "Hospital Attributes"}
            </h3>
            <div className="flex flex-wrap items-center gap-1.5">
              <div 
                onClick={() => setFilters({ ...filters, allDayOnly: !filters.allDayOnly })}
                className={`flex items-center gap-1 px-2 py-1 rounded-full cursor-pointer transition-colors ${
                  filters.allDayOnly 
                    ? 'bg-red-50 border border-red-200' 
                    : 'opacity-50 hover:opacity-70'
                }`}
              >
                <Clock size={14} className="text-red-500" />
                <span className="text-xs text-red-600 font-medium">
                  {lang === "zh" ? "24小时" : "24H"}
                </span>
              </div>

              <div 
                onClick={() => setFilters({ ...filters, proNetOnly: !filters.proNetOnly })}
                className={`flex items-center gap-1 px-2 py-1 rounded-full cursor-pointer transition-colors ${
                  filters.proNetOnly 
                    ? 'bg-red-50 border border-red-200' 
                    : 'opacity-50 hover:opacity-70'
                }`}
              >
                <Heart size={14} className="text-red-500" />
                <span className="text-xs text-red-600 font-medium">
                  {lang === "zh" ? "有住院代" : "On-site Rep"}
                </span>
              </div>

              <div 
                onClick={() => setFilters({ ...filters, expensiveOnly: !filters.expensiveOnly })}
                className={`flex items-center gap-1 px-2 py-1 rounded-full cursor-pointer transition-colors ${
                  filters.expensiveOnly 
                    ? 'bg-purple-50 border border-purple-200' 
                    : 'opacity-50 hover:opacity-70'
                }`}
              >
                <DollarSign size={14} className="text-purple-500" />
                <span className="text-xs text-purple-600 font-medium">
                  {lang === "zh" ? "昂贵医院" : "High Cost"}
                </span>
              </div>

              <div 
                onClick={() => setFilters({ ...filters, vaccineOnly: !filters.vaccineOnly })}
                className={`flex items-center gap-1 px-2 py-1 rounded-full cursor-pointer transition-colors ${
                  filters.vaccineOnly 
                    ? 'bg-green-50 border border-green-200' 
                    : 'opacity-50 hover:opacity-70'
                }`}
              >
                <Syringe size={14} className="text-green-500" />
                <span className="text-xs text-green-600 font-medium">
                  {lang === "zh" ? "疫苗机构" : "Vaccine"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={handleReset}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            {lang === "zh" ? "重置" : "Reset"}
          </button>
          <button
            onClick={handleApply}
            className="flex-1 px-4 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 active:bg-orange-700 transition-colors shadow-md"
          >
            {lang === "zh" ? "应用" : "Apply"}
          </button>
        </div>
      </div>
    </div>
  )
}
