export interface Hospital {
  allDayFlag: string
  cityChineseName: string
  cityEnglishName: string
  directBillingType: string
  expensiveFlag: string
  pChineseName: string
  pEnglishName: string
  preNetFlag: string
  proRepFlag: string
  productId: string
  providerId: string
  providerIdNew: string
  providerIndex: string
  vaccineFlag: string
  pinyin?: string
}

export interface FilterState {
  selectedCity: string
  searchQuery: string
  allDayOnly: boolean
  proNetOnly: boolean
  expensiveOnly: boolean
  vaccineOnly: boolean
  directBillingType?: string
}
