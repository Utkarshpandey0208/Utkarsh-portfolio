import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const namespace = requestUrl.hostname
  const readOnly = requestUrl.searchParams.get("readOnly") === "true"
  const params = new URLSearchParams({ readOnly: String(readOnly) })
  const endpoint = `https://counterapi.com/api/${encodeURIComponent(namespace)}/view/portfolio-homepage?${params}`

  try {
    const response = await fetch(endpoint, {
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    })

    if (!response.ok) {
      return NextResponse.json({ error: "Visitor count unavailable." }, { status: 502 })
    }

    const data = (await response.json()) as { value?: number }
    if (typeof data.value !== "number" || !Number.isFinite(data.value)) {
      return NextResponse.json({ error: "Visitor count unavailable." }, { status: 502 })
    }

    return NextResponse.json({ value: data.value }, { headers: { "Cache-Control": "no-store" } })
  } catch {
    return NextResponse.json({ error: "Visitor count unavailable." }, { status: 502 })
  }
}
