"use client"

import { useEffect, useState } from "react"
import { Eye } from "lucide-react"

const SESSION_KEY = "portfolio-visit-counted"

function ordinal(value: number) {
  const remainder = value % 100
  if (remainder >= 11 && remainder <= 13) return `${value}th`

  switch (value % 10) {
    case 1: return `${value}st`
    case 2: return `${value}nd`
    case 3: return `${value}rd`
    default: return `${value}th`
  }
}

export function VisitorCount() {
  const [count, setCount] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true

    async function loadCount() {
      try {
        const countedThisSession = window.sessionStorage.getItem(SESSION_KEY) === "true"
        const namespace = window.location.hostname
        const params = new URLSearchParams({ readOnly: String(countedThisSession) })
        const endpoint = `https://counterapi.com/api/${encodeURIComponent(namespace)}/view/portfolio-homepage?${params}`
        const response = await fetch(endpoint, { cache: "no-store" })

        if (!response.ok) throw new Error("Counter request failed")

        const data = (await response.json()) as { value?: number }
        if (active && typeof data.value === "number") {
          setCount(data.value)
          if (!countedThisSession) window.sessionStorage.setItem(SESSION_KEY, "true")
        } else if (active) setFailed(true)
      } catch {
        if (active) setFailed(true)
      }
    }

    void loadCount()
    return () => { active = false }
  }, [])

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/40 px-3 py-1.5 text-xs text-muted-foreground" aria-label={count === null ? (failed ? "Visitor count unavailable" : "Visitor count loading") : `You're the ${ordinal(count)} visitor`} title={failed ? "Visitor count could not be loaded" : undefined}>
      <Eye className="h-3.5 w-3.5 text-violet-400" />
      <span>{count === null ? (failed ? "Visitor count unavailable" : "Loading visitor count…") : <>You’re the <span className="font-semibold tabular-nums text-foreground">{ordinal(count)}</span> visitor!</>}</span>
    </div>
  )
}
