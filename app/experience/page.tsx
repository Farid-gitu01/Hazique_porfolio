"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Building } from "lucide-react"
import { experience } from "@/lib/constants"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function ExperiencePage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-12">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold">Experience</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              My professional journey in data analytics and business intelligence
            </p>
          </motion.div>

          {/* Timeline */}
          <motion.div variants={itemVariants} className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <motion.div key={index} variants={itemVariants} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-8 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block" />

                  <Card className="glass md:ml-16">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl font-heading">{exp.title}</CardTitle>
                          <div className="flex items-center space-x-4 text-muted-foreground mt-2">
                            <div className="flex items-center space-x-1">
                              <Building className="h-4 w-4" />
                              <span>{exp.company}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>
                        <Badge variant="secondary" className="flex items-center space-x-1 w-fit">
                          <Calendar className="h-3 w-3" />
                          <span>{exp.period}</span>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <h4 className="font-semibold">Key Responsibilities & Achievements</h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((responsibility, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                              <span className="text-muted-foreground">{responsibility}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Metrics */}
          <motion.div variants={itemVariants}>
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-center">Impact & Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div className="space-y-2">
                    <div className="text-3xl font-heading font-bold text-primary">9+</div>
                    <div className="text-sm text-muted-foreground">Months of Experience</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-heading font-bold text-primary">5+</div>
                    <div className="text-sm text-muted-foreground">Dashboards Built</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-heading font-bold text-primary">100%</div>
                    <div className="text-sm text-muted-foreground">Data Accuracy</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills Developed */}
          <motion.div variants={itemVariants}>
            <Card className="glass">
              <CardHeader>
                <CardTitle>Skills Developed Through Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    "Data Collection",
                    "Data Cleaning",
                    "Dashboard Creation",
                    "Report Generation",
                    "SQL Optimization",
                    "Python Automation",
                    "Cross-functional Collaboration",
                    "Data Validation",
                  ].map((skill) => (
                    <Badge key={skill} variant="outline" className="justify-center p-2">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
