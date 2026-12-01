"use client"

import { motion } from "framer-motion"
import { Award, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Certificate = {
  title: string
  issuer: string
  details?: string[]
  category: string
}

const certificates: Certificate[] = [
  {
    title: "Vue Certification",
    issuer: "Udemy",
    category: "Frontend",
  },
  {
    title: "React Certification",
    issuer: "Udemy (Maximilian Schwarzmüller)",
    category: "Frontend",
  },
  {
    title: "The Complete JavaScript Course: From Zero to Expert",
    issuer: "Udemy (Jonas Schmedtmann)",
    category: "JavaScript",
  },
  {
    title: "Full-Stack Development (Next.js, Laravel PHP, PostgreSQL)",
    issuer: "GDG Baghdad",
    category: "Full-Stack",
  },
  {
    title: "Google UX Design Professional Certificate",
    issuer: "Coursera",
    category: "UX Design",
    details: [
      "Foundations of UX Design",
      "Start the UX Design Process",
      "Build Wireframes",
      "Conduct UX Research",
      "Design a UX for Social Good",
    ],
  },
  {
    title: "Summer Internship (2024)",
    issuer: "Aswar Academy",
    category: "Infrastructure",
    details: ["Networks", "Fiber Optics", "Security Cameras"],
  },
]

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 px-4 md:px-6 bg-muted/30">
      <div className="container max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight mb-2">
            Certificates &amp; Training
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Verified certifications in frontend engineering, full-stack development, UX design, and digital strategy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="h-full glass glass-dark border-border/50 hover:border-primary/40 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                        <Award className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-base leading-snug">
                          {cert.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="shrink-0 text-xs">
                      {cert.category}
                    </Badge>
                  </div>
                </CardHeader>

                {cert.details && cert.details.length > 0 && (
                  <CardContent className="pt-0">
                    <ul className="space-y-1.5 mt-1">
                      {cert.details.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-muted-foreground"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

