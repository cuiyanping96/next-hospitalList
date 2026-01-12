import { NextResponse } from "next/server"
import hospitalsData from "@/public/api/hospitals.json"

export async function GET() {
  return NextResponse.json(hospitalsData)
}
