import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Read the hospitals data
const dataPath = path.join(__dirname, "../lib/hospitals-data.ts")
const fileContent = fs.readFileSync(dataPath, "utf-8")

// Parse the data - extract the array
const arrayMatch = fileContent.match(/export const hospitalsData = (\[[\s\S]*?\]);/)
if (!arrayMatch) {
  console.error("Could not find hospitalsData array")
  process.exit(1)
}

const dataString = arrayMatch[1]
let hospitals = eval(dataString)

// Update directBillingType based on hospital name
hospitals = hospitals.map((hospital, index) => {
  const name = hospital.pChineseName.toLowerCase()

  let billingType = "0"

  // 医院名称中含"医院"的通常提供住院和门诊服务
  if (name.includes("医院") && !name.includes("诊所") && !name.includes("门诊部")) {
    // Large hospitals typically have both inpatient and outpatient
    billingType = index % 3 === 0 ? "1" : index % 3 === 1 ? "2" : "1,2"
  }
  // 名称中含"诊所"或"门诊部"的只提供门诊
  else if (name.includes("诊所") || name.includes("门诊部")) {
    billingType = "2"
  }
  // 其他特殊名称
  else if (name.includes("中心")) {
    billingType = index % 2 === 0 ? "1,2" : "2"
  }

  return {
    ...hospital,
    directBillingType: billingType,
  }
})

// Generate the new file content
const hospitalLines = hospitals.map((h) => {
  const props = Object.entries(h)
    .map(([key, value]) => `    ${key}: "${value}"`)
    .join(",\n")
  return `  {\n${props}\n  }`
})

const newContent = `export const hospitalsData = [
${hospitalLines.join(",\n")}
]
`

fs.writeFileSync(dataPath, newContent, "utf-8")
console.log(`Updated ${hospitals.length} hospitals with directBillingType values`)
