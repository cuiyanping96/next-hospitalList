"use client"
import type { Hospital } from "@/types/hospital"
import { Clock, Heart, DollarSign, Syringe } from "lucide-react"

interface HospitalListItemProps {
  hospital: Hospital
  lang: "zh" | "en"
}

export default function HospitalListItem({ hospital, lang }: HospitalListItemProps) {
  const handleClick = () => {
    const url = `http://apist.mshtsasia.com/wechat-hospital?providerId=${hospital.providerIdNew}`
    window.open(url, "_blank")
  }

  const hasAllDay = hospital.allDayFlag === "1"
  const hasProRep = hospital.proRepFlag === "1"
  const hasExpensive = hospital.expensiveFlag === "1"
  const hasVaccine = hospital.vaccineFlag === "1"

  return (
    <div
      onClick={handleClick}
      className="px-6 py-4 hover:bg-blue-50 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0 group"
    >
      {/* Main hospital name with icon bullets */}
      <div className="flex flex-col gap-2">
        {/* Hospital name in current language */}
        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
          {lang === "zh" ? hospital.pChineseName : hospital.pEnglishName}
        </h3>

        {/* Icons display in both Chinese and English modes with appropriate labels */}
        {(lang === "zh" || lang === "en") && (
          <div className="flex flex-wrap items-center gap-1.5">
            {hasAllDay && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-red-50 border border-red-200">
                <Clock size={14} className="text-red-500" />
                <span className="text-xs text-red-600 font-medium">{lang === "zh" ? "24小时" : "24H"}</span>
              </div>
            )}
            {hasProRep && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-red-50 border border-red-200">
                <Heart size={14} className="text-red-500" />
                <span className="text-xs text-red-600 font-medium">{lang === "zh" ? "有住院代" : "On-site Rep"}</span>
              </div>
            )}
            {hasExpensive && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-purple-50 border border-purple-200">
                <DollarSign size={14} className="text-purple-500" />
                <span className="text-xs text-purple-600 font-medium">{lang === "zh" ? "昂贵医院" : "High Cost"}</span>
              </div>
            )}
            {hasVaccine && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-50 border border-green-200">
                <Syringe size={14} className="text-green-500" />
                <span className="text-xs text-green-600 font-medium">{lang === "zh" ? "疫苗机构" : "Vaccine"}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
