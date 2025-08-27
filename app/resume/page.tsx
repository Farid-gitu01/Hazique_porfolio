"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, ExternalLink } from "lucide-react"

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

export default function ResumePage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-12">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold">Resume</h1>
            <p className="text-xl text-muted-foreground">Download my complete resume or view it online</p>
          </motion.div>

          {/* Download Section */}
          <motion.div variants={itemVariants}>
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-center">Download Resume</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <p className="text-muted-foreground">
                  Get the latest version of my resume with complete details about my experience, skills, and
                  achievements in data analytics.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="group">
                    <Download className="mr-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
                    Download PDF Resume
                  </Button>

                  <Button variant="outline" size="lg" className="glass bg-transparent">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Online
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground">
                  Last updated:{" "}
                  {new Date().toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Resume Preview */}
          <motion.div variants={itemVariants}>
            <Card className="glass">
              <CardHeader>
                <CardTitle>Resume Highlights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Professional Summary */}
                <div>
                  <h3 className="font-heading font-semibold mb-3">Professional Summary</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    ExcelR-certified data professional with 9 months' experience building analytics dashboards,
                    cleaning/analyzing large datasets, and driving data-driven decisions using SQL, Python, Excel, Power
                    BI, and Tableau. Currently pursuing B.E. in Computer Science Engineering with AIML specialization
                    from Mumbai University.
                  </p>
                </div>

                {/* Core Competencies */}
                <div>
                  <h3 className="font-heading font-semibold mb-3">Core Competencies</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {[
                      "Data Analysis",
                      "SQL Querying",
                      "Python Programming",
                      "Power BI",
                      "Tableau",
                      "Excel Advanced",
                      "Statistical Analysis",
                      "Machine Learning",
                      "Data Visualization",
                      "Business Intelligence",
                      "Data Cleaning",
                      "Report Generation",
                    ].map((skill) => (
                      <div key={skill} className="text-sm text-muted-foreground">
                        • {skill}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Achievements */}
                <div>
                  <h3 className="font-heading font-semibold mb-3">Key Achievements</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">
                        Built 5+ interactive dashboards improving decision-making efficiency by 40%
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">
                        Analyzed large datasets (1M+ records) with 100% accuracy in data validation
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">
                        National-level Karate Player demonstrating discipline and performance under pressure
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">
                        Multiple certifications from ExcelR and Anudip in Data Analytics and Data Science
                      </span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact CTA */}
          <motion.div variants={itemVariants}>
            <Card className="glass border-primary/20">
              <CardContent className="p-8 text-center">
                <h3 className="font-heading font-semibold mb-4">Interested in working together?</h3>
                <p className="text-muted-foreground mb-6">
                  I'm always open to discussing new opportunities and exciting data projects.
                </p>
                <Button asChild size="lg">
                  <a href="/contact">Get In Touch</a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
