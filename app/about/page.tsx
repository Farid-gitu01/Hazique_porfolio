"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, MapPin, Phone, Mail, Linkedin, Github } from "lucide-react"
import { personalInfo, skills, education, certifications, interests } from "@/lib/constants"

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

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-16">
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl font-heading font-bold">About Me</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Passionate about transforming data into actionable insights that drive business decisions
            </p>
          </motion.div>

          {/* Bio Section */}
          <motion.div variants={itemVariants}>
            <Card className="glass">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl font-heading font-bold">My Story</h2>
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                      <p>
                        I'm a dedicated data professional with a passion for uncovering insights hidden within complex
                        datasets. Currently pursuing my B.E. in Computer Science Engineering with AIML specialization
                        from Mumbai University, I've gained hands-on experience as a Data Analyst Intern at AI Variant
                        in Bangalore.
                      </p>
                      <p>
                        My journey in data analytics began with a fascination for patterns and trends. Over the past 9
                        months, I've honed my skills in building interactive dashboards, cleaning and analyzing large
                        datasets, and supporting data-driven decision making across various business functions.
                      </p>
                      <p>
                        Beyond my technical expertise, I bring a unique perspective shaped by my background as a
                        national-level karate player, which has instilled in me discipline, focus, and the ability to
                        perform under pressure.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-heading font-semibold mb-4">Contact Info</h3>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3 text-sm">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span>{personalInfo.location}</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm">
                          <Phone className="h-4 w-4 text-primary" />
                          <span>{personalInfo.phone}</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm">
                          <Mail className="h-4 w-4 text-primary" />
                          <span>{personalInfo.email}</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm">
                          <Linkedin className="h-4 w-4 text-primary" />
                          <span>{personalInfo.linkedin}</span>
                        </div>
                        <div className="flex items-center space-x-3 text-sm">
                          <Github className="h-4 w-4 text-primary" />
                          <span>{personalInfo.github}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-heading font-semibold mb-4">Achievement</h3>
                      <div className="flex items-center space-x-2">
                        <Trophy className="h-5 w-5 text-primary" />
                        <span className="text-sm font-medium">National-level Karate Player</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills Grid */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-heading font-bold text-center mb-12">Technical Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="glass">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold mb-4 text-primary">Core Tools</h3>
                  <div className="space-y-2">
                    {skills.coreTools.map((skill) => (
                      <Badge key={skill} variant="secondary" className="w-full justify-start">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold mb-4 text-primary">Programming & Analytics</h3>
                  <div className="space-y-2">
                    {skills.programmingAnalytics.map((skill) => (
                      <Badge key={skill} variant="secondary" className="w-full justify-start">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold mb-4 text-primary">AI/ML</h3>
                  <div className="space-y-2">
                    {skills.aiMl.map((skill) => (
                      <Badge key={skill} variant="secondary" className="w-full justify-start">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold mb-4 text-primary">Other Skills</h3>
                  <div className="space-y-2">
                    {skills.other.map((skill) => (
                      <Badge key={skill} variant="secondary" className="w-full justify-start">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Education & Certifications */}
          <motion.div variants={itemVariants}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="glass">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-heading font-bold mb-6">Education</h3>
                  {education.map((edu, index) => (
                    <div key={index} className="space-y-2">
                      <h4 className="font-semibold">{edu.degree}</h4>
                      <p className="text-muted-foreground">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground">{edu.period}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="glass">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-heading font-bold mb-6">Certifications</h3>
                  <div className="space-y-3">
                    {certifications.map((cert, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Interests */}
          <motion.div variants={itemVariants}>
            <Card className="glass">
              <CardContent className="p-8">
                <h3 className="text-2xl font-heading font-bold mb-6 text-center">Interests & Hobbies</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {interests.map((interest) => (
                    <Badge key={interest} variant="outline" className="glass">
                      {interest}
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
