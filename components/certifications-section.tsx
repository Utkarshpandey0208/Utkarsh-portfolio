"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { BadgeCheck, ChevronLeft, ChevronRight, ExternalLink, Eye, FileBadge } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

type Credential = {
  title: string
  issuer: string
  kind: string
  description: string
  project?: string
  certificateUrl: string
}

const certifications: Credential[] = [
  { title: "Cloud Computing", issuer: "NPTEL", kind: "Course Certification", description: "Completed the NPTEL course in Cloud Computing.", certificateUrl: "/certificates/Cloud_Computing.png" },
  { title: "Programming in Java", issuer: "NPTEL", kind: "Course Certification", description: "Completed the NPTEL course in Programming in Java.", certificateUrl: "/certificates/Programming_in_java.png" },
  { title: "Advanced Cybersecurity Concepts Bootcamp", issuer: "DSCI · TIMSCDR College", kind: "40-hour Bootcamp", description: "Completed a 40-hour bootcamp program covering advanced cybersecurity concepts at TIMSCDR College.", certificateUrl: "/certificates/Dsci%20Achievement%20Certificate%20Employment%20Express%20Mumbai%20Advanced%20Cyber%20Skill%20Centre.jpg" },
  { title: "NASA Space Apps Hackathon", issuer: "NASA Space Apps Challenge", kind: "Participation Certificate", description: "Participated in the NASA Space Apps Hackathon and developed a prototype addressing astronaut health monitoring.", project: "OrbitalPulse — an AI-powered astronaut health monitoring system prototype.", certificateUrl: "/certificates/Nasa_Space_Apps.png" },
  { title: "Synapse Technical Event", issuer: "College Technical Event", kind: "Runner-up Certificate", description: "Earned runner-up recognition at the college technical event.", project: "SwiftPass — an ambulance detection and smart traffic signal system.", certificateUrl: "/certificates/Synapse_Certificate.jpg" },
  { title: "GenAI Hackathon", issuer: "Hackathon Participation", kind: "Participation Certificate", description: "Participated in a generative AI hackathon and built a crop pollination detection project.", project: "AI crop pollination detection project.", certificateUrl: "/certificates/Utkarsh_genAi_certificate.png" },
]

function CertificateDocument({ credential }: { credential: Credential }) {
  const isPdf = credential.certificateUrl.toLowerCase().endsWith(".pdf")
  return (
    <div className="overflow-hidden rounded-xl border border-border/70 bg-card">
      {isPdf ? <iframe title={`${credential.title} certificate`} src={`${credential.certificateUrl}#toolbar=0&view=FitH`} className="h-[58vh] min-h-[360px] w-full bg-white" /> : <img src={credential.certificateUrl} alt={`${credential.title} certificate`} className="max-h-[58vh] w-full bg-white object-contain" />}
      <div className="flex items-center justify-between gap-3 border-t border-border/60 px-4 py-3">
        <p className="text-xs text-muted-foreground">Uploaded certificate · {credential.kind}</p>
      </div>
    </div>
  )
}

export function CertificationsSection() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const scrollCertifications = (direction: "left" | "right") => {
    if (!carouselRef.current) return
    carouselRef.current.scrollBy({ left: direction === "left" ? -carouselRef.current.clientWidth * 0.8 : carouselRef.current.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <section id="certifications" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-violet-400">Credentials & Recognition</p>
          <h3 className="text-4xl font-bold gradient-text md:text-5xl">Certifications</h3>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Course credentials, bootcamp training, and hackathon recognition.</p>
        </motion.div>

        <div className="relative">
          <button type="button" onClick={() => scrollCertifications("left")} aria-label="Scroll certifications left" className="absolute -left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-background/90 text-foreground shadow-lg backdrop-blur-md transition hover:border-violet-500/40 hover:text-violet-300 md:flex"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => scrollCertifications("right")} aria-label="Scroll certifications right" className="absolute -right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-background/90 text-foreground shadow-lg backdrop-blur-md transition hover:border-violet-500/40 hover:text-violet-300 md:flex"><ChevronRight className="h-5 w-5" /></button>
          <div ref={carouselRef} className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 py-3 md:px-2">
            {certifications.map((credential, index) => (
              <motion.article key={credential.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07, duration: 0.45 }} className="group flex min-h-[360px] w-[min(86vw,30rem)] shrink-0 snap-center flex-col rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-950/15 md:w-[calc((100%-1.25rem)/2)]">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400 transition-colors group-hover:bg-violet-500/15"><FileBadge className="h-6 w-6" /></span>
                  <span className="rounded-full border border-border/60 bg-background/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{credential.kind}</span>
                </div>
                <h4 className="text-lg font-semibold leading-snug text-foreground">{credential.title}</h4>
                <p className="mt-1 text-sm font-medium text-violet-300">{credential.issuer}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{credential.description}</p>
                {credential.project && <div className="mt-4 rounded-xl border border-border/50 bg-background/40 p-3"><p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Project</p><p className="mt-1 text-xs leading-relaxed text-foreground/80">{credential.project}</p></div>}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-border/50 pt-4">
                  <Dialog>
                    <DialogTrigger asChild><Button variant="outline" size="sm" className="rounded-full"><Eye className="h-3.5 w-3.5" /> Preview certificate</Button></DialogTrigger>
                    <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-border/70 bg-background p-5 sm:p-7">
                      <DialogHeader className="mb-2"><DialogTitle className="text-xl">{credential.title}</DialogTitle><DialogDescription>{credential.issuer} · {credential.kind}</DialogDescription></DialogHeader>
                      <CertificateDocument credential={credential} />
                      <p className="text-sm leading-relaxed text-muted-foreground">{credential.description}{credential.project ? ` ${credential.project}` : ""}</p>
                    </DialogContent>
                  </Dialog>
                  <Button size="sm" className="rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white" asChild><a href={credential.certificateUrl} target="_blank" rel="noopener noreferrer"><BadgeCheck className="h-3.5 w-3.5" /> View credential <ExternalLink className="h-3 w-3" /></a></Button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-center gap-2 text-sm text-muted-foreground"><span className="h-px w-8 bg-border" /><span className="md:hidden">Swipe right for more certifications</span><span className="hidden md:inline">Slide right for more certifications</span><ChevronRight className="h-4 w-4 text-violet-400" /></div>
      </div>
    </section>
  )
}
