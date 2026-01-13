import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { EducationSection } from "@/components/sections/education-section"
import { ServicesSection } from "@/components/sections/services-section"
import { LocationsSection } from "@/components/sections/locations-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { NewsSection } from "@/components/sections/news-section"
import { ContactSection } from "@/components/sections/contact-section"
import { WorkExperienceSection } from "@/components/sections/work-experience-section"
import {
  getHero,
  getAbout,
  getEducation,
  getServices,
  getLocations,
  getTestimonials,
  getNews,
  getContact,
  getWorkExperience,
} from "@/lib/api"

export default async function Home() {
  const [hero, about, education, services, locations, testimonials, news, contact, workExperience] = await Promise.all([
    getHero().catch(() => null),
    getAbout().catch(() => null),
    getEducation().catch(() => null),
    getServices().catch(() => []),
    getLocations().catch(() => []),
    getTestimonials().catch(() => []),
    getNews().catch(() => []),
    getContact().catch(() => null),
    getWorkExperience().catch(() => []),
  ])

  return (
    <main className="min-h-screen">
      <Navigation />
      {hero && <HeroSection data={hero} />}
      {about && <AboutSection data={about} />}
      {services.length > 0 && <ServicesSection services={services} />}
      {education && <EducationSection data={education} />}
      {locations.length > 0 && <LocationsSection locations={locations} />}
      {workExperience.length > 0 && <WorkExperienceSection experiences={workExperience} />}
      {testimonials.length > 0 && <TestimonialsSection testimonials={testimonials} />}
      {news.length > 0 && <NewsSection news={news} />}
      {contact && <ContactSection contact={contact} />}
    </main>
  )
}
