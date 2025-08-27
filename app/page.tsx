"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const skills = [
  "Advanced Excel",
  "SQL",
  "Power BI",
  "Tableau",
  "Python",
  "R",
  "Statistics",
  "Machine Learning",
  "NLP",
  "Business Analysis",
]

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-black to-red-800/5" />
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-600/20 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 25,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center space-y-12">
            {/* Profile Photo Section */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <div className="relative">
                {/* Enhanced multi-layer glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/50 to-red-700/40 rounded-full blur-3xl transform scale-125" />
                <div className="absolute inset-0 bg-gradient-to-br from-red-400/30 to-red-600/20 rounded-full blur-xl transform scale-110" />

                <div className="relative">
                  {/* Triple ring border effect */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500 via-red-600 to-red-700 p-1">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-red-500/20 to-red-700/10 p-1">
                      <div className="w-full h-full rounded-full bg-black/60 backdrop-blur-sm p-1">
                        <div className="w-full h-full rounded-full bg-gradient-to-br from-red-500/10 to-transparent" />
                      </div>
                    </div>
                  </div>

                  {/* Photo container with enhanced sizing */}
                  <div className="relative p-3">
                    <div className="relative overflow-hidden rounded-full shadow-2xl shadow-red-500/40">
                      <Image
                        src="/images/hazique-profile.png"
                        alt="Hazique Khalique - Data Analyst"
                        width={400}
                        height={400}
                        className="h-80 w-80 md:h-96 md:w-96 lg:h-[400px] lg:w-[400px] object-cover object-center rounded-full"
                        priority
                      />
                      {/* Enhanced overlay for better integration */}
                      <div className="absolute inset-0 bg-gradient-to-t from-red-600/8 via-transparent to-red-400/5 rounded-full" />
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-red-500/5 to-red-700/10 rounded-full" />
                    </div>
                  </div>
                </div>

                {/* Enhanced floating accent elements */}
                <motion.div
                  className="absolute -top-8 -right-8 w-6 h-6 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-lg shadow-red-500/60"
                  animate={{
                    y: [0, -12, 0],
                    scale: [1, 1.3, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
                />
                <motion.div
                  className="absolute -bottom-10 -left-10 w-8 h-8 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-lg shadow-red-600/60"
                  animate={{
                    y: [0, 12, 0],
                    scale: [1, 0.7, 1],
                    rotate: [360, 180, 0],
                  }}
                  transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
                />
                <motion.div
                  className="absolute top-1/3 -right-12 w-4 h-4 bg-gradient-to-br from-red-300 to-red-500 rounded-full shadow-md shadow-red-400/60"
                  animate={{
                    x: [0, 8, 0],
                    opacity: [0.6, 1, 0.6],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY }}
                />
                <motion.div
                  className="absolute bottom-1/3 -left-12 w-5 h-5 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-md shadow-red-500/60"
                  animate={{
                    x: [0, -8, 0],
                    opacity: [0.7, 1, 0.7],
                    rotate: [0, -180, -360],
                  }}
                  transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY }}
                />
              </div>
            </motion.div>

            {/* Content Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-8 text-center max-w-4xl"
            >
              <div className="space-y-4">
                <motion.h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  <span className="text-white">Hazique</span> <span className="text-red-500">Khalique</span>
                </motion.h1>

                <motion.p
                  className="text-xl sm:text-2xl text-gray-300 font-medium"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                >
                  Data Analyst · Business Analyst · Data Scientist
                </motion.p>
              </div>

              <motion.p
                className="text-lg text-gray-400 leading-relaxed max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              >
                ExcelR-certified data professional with 9 months' experience building analytics dashboards,
                cleaning/analyzing large datasets, and driving data-driven decisions using SQL, Python, Excel, Power BI,
                and Tableau.
              </motion.p>

              <motion.div
                className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              >
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 1.1 + index * 0.1 }}
                  >
                    <Badge
                      variant="outline"
                      className="border-red-500/50 text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.3 }}
              >
                <Button asChild size="lg" className="group bg-red-600 hover:bg-red-700 text-white border-0">
                  <Link href="/projects">
                    View Projects
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="glass-red bg-transparent border-red-500/50 text-red-400 hover:bg-red-500/10"
                >
                  <Link href="/resume">
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                className="flex justify-center space-x-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.5 }}
              >
                <a
                  href="https://linkedin.com/in/hazique-khalique"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Linkedin className="h-6 w-6" />
                  <span className="sr-only">LinkedIn</span>
                </a>
                <a
                  href="https://github.com/HaziqueKhalique"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Github className="h-6 w-6" />
                  <span className="sr-only">GitHub</span>
                </a>
                <a
                  href="mailto:khaziquekhalique@gmail.com"
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Mail className="h-6 w-6" />
                  <span className="sr-only">Email</span>
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
