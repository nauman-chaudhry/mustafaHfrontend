"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    // Set initial state
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  // Prevent hydration mismatch by using consistent initial state
  const navBgClass = mounted && isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
  const textColorClass = mounted && isScrolled ? "text-[#005EAB]" : "text-white"
  const linkColorClass = mounted && isScrolled 
    ? "text-[#005EAB] hover:text-[#0074C7]" 
    : "text-white/90 hover:text-white"

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBgClass}`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button
            onClick={() => scrollToSection("hero")}
            className={`font-semibold text-lg lg:text-xl transition-colors ${textColorClass} hover:opacity-80`}
          >
            Dr. Mustafa Hammad
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("about")}
              className={`transition-colors font-medium ${linkColorClass}`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className={`transition-colors font-medium ${linkColorClass}`}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("education")}
              className={`transition-colors font-medium ${linkColorClass}`}
            >
              Education
            </button>
            <button
              onClick={() => scrollToSection("work-experience")}
              className={`transition-colors font-medium ${linkColorClass}`}
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("locations")}
              className={`transition-colors font-medium ${linkColorClass}`}
            >
              Locations
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className={`transition-colors font-medium ${linkColorClass}`}
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection("news")}
              className={`transition-colors font-medium ${linkColorClass}`}
            >
              News
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] hover:opacity-90 text-white"
            >
              Contact
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden ${mounted && isScrolled ? "text-[#005EAB]" : "text-white"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border py-4 space-y-4">
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left px-4 py-2 text-[#005EAB] hover:bg-[#F5F7FA]"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="block w-full text-left px-4 py-2 text-[#005EAB] hover:bg-[#F5F7FA]"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("education")}
              className="block w-full text-left px-4 py-2 text-[#005EAB] hover:bg-[#F5F7FA]"
            >
              Education
            </button>
            <button
              onClick={() => scrollToSection("work-experience")}
              className="block w-full text-left px-4 py-2 text-[#005EAB] hover:bg-[#F5F7FA]"
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("locations")}
              className="block w-full text-left px-4 py-2 text-[#005EAB] hover:bg-[#F5F7FA]"
            >
              Locations
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="block w-full text-left px-4 py-2 text-[#005EAB] hover:bg-[#F5F7FA]"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection("news")}
              className="block w-full text-left px-4 py-2 text-[#005EAB] hover:bg-[#F5F7FA]"
            >
              News
            </button>
            <div className="px-4">
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] hover:opacity-90 text-white"
              >
                Contact
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
