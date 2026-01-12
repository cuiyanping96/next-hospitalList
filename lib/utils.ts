import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Hospital } from "@/types/hospital"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const pinyinMap: Record<string, string> = {
  北京: "beijing",
  上海: "shanghai",
  广州: "guangzhou",
  深圳: "shenzhen",
  成都: "chengdu",
  杭州: "hangzhou",
  南京: "nanjing",
  武汉: "wuhan",
  西安: "xian",
  长沙: "changsha",
  宝鸡: "baoji",
  重庆: "chongqing",
  大连: "dalian",
  东莞: "dongguan",
  佛山: "foshan",
  福州: "fuzhou",
  常州: "changzhou",
}

export function getPinyin(chineseName: string): string {
  return pinyinMap[chineseName] || chineseName.toLowerCase()
}

export function groupByCity(hospitals: Hospital[]): Record<string, Hospital[]> {
  return hospitals.reduce(
    (acc, hospital) => {
      const city = hospital.cityChineseName
      if (!acc[city]) {
        acc[city] = []
      }
      acc[city].push(hospital)
      return acc
    },
    {} as Record<string, Hospital[]>,
  )
}
