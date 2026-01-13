"use client"

import { Stethoscope, Award, Users, Clock, ChevronRight, CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import * as LucideIcons from "lucide-react"

interface HeroData {
  title: string
  subtitle: string
  bio: string
  image?: string
  stats: Array<{ label: string; value: string; icon?: string }>
  specialties: Array<{ name: string }>
  badge: string
}

interface HeroSectionProps {
  data: HeroData
}

const iconMap: Record<string, any> = {
  Clock,
  Award,
  Users,
  Stethoscope,
}

// Medical institutions and affiliations
const affiliations = [
  { name: "Emory University", type: "Fellowship" },
  { name: "SUNY", type: "Residency" },
  { name: "LECOM", type: "Medical School" },
  { name: "NeuroMedical Institute", type: "Former Practice" },
]

export function HeroSection({ data }: HeroSectionProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const getIcon = (iconName?: string) => {
    if (!iconName) return Clock
    return iconMap[iconName] || Clock
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#4DB3F6] via-[#0074C7] to-[#005EAB]"
    >
      {/* Modern animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#4DB3F6]/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "8s" }} />
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-[#005EAB]/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "10s", animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#0074C7]/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "12s", animationDelay: "1s" }} />
        
        {/* Subtle mesh gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10 px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content - Takes 7 columns */}
          <div
            className={`lg:col-span-7 space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/15 backdrop-blur-xl rounded-full border border-white/30 shadow-lg hover:bg-white/20 transition-all w-fit">
              <Stethoscope className="w-5 h-5 text-white" />
              <span className="text-sm font-semibold text-white">{data.badge}</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.1]">
                <span className="text-white block">{data.title}</span>
                <span className="text-white/95 block">{data.subtitle}</span>
              </h1>
              
              {/* Elegant divider */}
              <div className="flex items-center gap-2 pt-2">
                <div className="h-1 w-12 bg-white/60 rounded-full" />
                <div className="h-1 w-6 bg-white rounded-full" />
              </div>
            </div>

            {/* Bio */}
            <p className="text-xl sm:text-2xl text-white/95 leading-relaxed max-w-2xl font-light">
              {data.bio}
            </p>

            {/* Key Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {[
                "Board-Certified Neurologist",
                "20+ Years Experience",
                "Interventional Pain Specialist",
                "Sleep Medicine Expert"
              ].map((highlight, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-white/90 flex-shrink-0" />
                  <span className="text-white/90 font-medium">{highlight}</span>
                </div>
              ))}
            </div>

            {/* Specialties */}
            <div className="flex flex-wrap gap-3 pt-2">
              {data.specialties.map((specialty, index) => (
                <span
                  key={index}
                  className="px-5 py-2.5 bg-white/15 backdrop-blur-md rounded-full text-sm font-medium border border-white/25 hover:bg-white/25 transition-all hover:scale-105"
                >
                  {specialty.name}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="bg-white text-[#005EAB] hover:bg-white/95 shadow-xl hover:shadow-2xl transition-all hover:scale-105 px-8 py-6 text-lg font-semibold rounded-full group"
              >
                Book Consultation
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={() => scrollToSection("about")}
                size="lg"
                variant="outline"
                className="border-2 border-white/40 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 px-8 py-6 text-lg font-semibold rounded-full"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {data.stats.map((stat, index) => {
                const IconComponent = getIcon(stat.icon)
                return (
                  <div
                    key={index}
                    className="bg-white/15 backdrop-blur-xl rounded-2xl p-5 border border-white/25 hover:bg-white/20 transition-all hover:scale-105 text-center"
                  >
                    <IconComponent className="w-6 h-6 mb-2 text-white/90 mx-auto" />
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-white/80 font-medium">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Side - Takes 5 columns with smaller image */}
          <div
            className={`lg:col-span-5 relative transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative">
              {/* Image container - smaller and more elegant */}
              <div className="relative rounded-2xl overflow-hidden border-4 border-white/30 shadow-2xl bg-white/10 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
                {data.image ? (
                  <img
                    src={data.image}
                    alt={`${data.title} ${data.subtitle}`}
                    className="w-full h-auto object-cover"
                  />
                ) : (
                  <div className="w-full h-[400px] bg-white/10 flex items-center justify-center">
                    <div className="text-center">
                      <Stethoscope className="w-20 h-20 text-white/30 mx-auto mb-4" />
                      <span className="text-white/50">Professional Photo</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Affiliations/Companies Section */}
        <div className="mt-20 pt-12 border-t border-white/20">
          <div className="text-center mb-8">
            <p className="text-white/70 text-sm font-medium uppercase tracking-wider mb-2">Training & Affiliations</p>
            <p className="text-white/50 text-xs">Prestigious institutions and medical centers</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {affiliations.map((affiliation, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:bg-white/15 hover:border-white/30 transition-all hover:scale-105 text-center group"
              >
                <div className="w-12 h-12 bg-white/20 rounded-lg mx-auto mb-3 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{affiliation.name}</h3>
                <p className="text-white/60 text-xs">{affiliation.type}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
