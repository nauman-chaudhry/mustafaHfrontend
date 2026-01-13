import { Navigation } from "@/components/navigation"
import { ServicesSection } from "@/components/sections/services-section"
import { getServices } from "@/lib/api"

export default async function ServicesPage() {
  const services = await getServices().catch(() => [])

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <ServicesSection services={services} />
      </div>
    </main>
  )
}

