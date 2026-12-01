"use client"

import { motion } from "framer-motion"

const groups = [
  { label: "Languages", items: ["Python", "Java", "SQL", "JavaScript", "HTML", "CSS"], accent: "from-violet-500 to-blue-500" },
  { label: "Frameworks", items: ["Spring Boot", "React"], accent: "from-cyan-400 to-blue-500" },
  { label: "Libraries", items: ["Pandas", "NumPy", "OpenCV", "Scikit-learn"], accent: "from-fuchsia-500 to-violet-500" },
  { label: "Databases", items: ["MySQL"], accent: "from-emerald-400 to-cyan-500" },
]

export function TechStackSection() {
  return (
    <section id="tech-stack" className="relative overflow-hidden px-6 py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[100px]" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet-400">Technologies</p>
          <h3 className="text-4xl font-bold gradient-text md:text-5xl">My Tech Stack</h3>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Languages, frameworks, libraries, and databases I use to build.</p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((group, index) => (
            <motion.div key={group.label} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.45 }} className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm transition-colors hover:border-violet-500/35">
              <div className={`absolute left-0 top-0 h-px w-full bg-gradient-to-r ${group.accent} opacity-70`} />
              <div className="mb-5 flex items-center gap-3">
                <span className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${group.accent} shadow-[0_0_14px_currentColor]`} />
                <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">{group.label}</h4>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item, itemIndex) => (
                  <motion.span key={item} whileHover={{ y: -3, scale: 1.03 }} transition={{ duration: 0.18 }} className="rounded-xl border border-border/60 bg-background/70 px-4 py-2.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-violet-500/40 hover:bg-violet-500/10">
                    <span className="mr-2 font-mono text-xs text-violet-400">{String(itemIndex + 1).padStart(2, "0")}</span>{item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
