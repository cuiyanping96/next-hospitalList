export const CITY_NAMES: Record<string, { zh: string; en: string }> = {
  北京: { zh: "北京", en: "Beijing" },
  上海: { zh: "上海", en: "Shanghai" },
  广州: { zh: "广州", en: "Guangzhou" },
  深圳: { zh: "深圳", en: "Shenzhen" },
}

export function getCityEnglishName(chineseName: string): string {
  return CITY_NAMES[chineseName]?.en || chineseName
}

