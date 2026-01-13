import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { MapPin, Phone, Mail } from "lucide-react"
import { getLocations } from "@/lib/api"

export default async function LocationsPage() {
  const locations = await getLocations().catch(() => [])

  return (
    <main className="min-h-screen">
      <Navigation />
      <section className="pt-20 py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#005EAB] mb-4">Practice Locations</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] mx-auto mb-6"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location: any) => (
              <Card key={location._id} className="p-8 border-[#4DB3F6]/20 hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-semibold text-[#005EAB] mb-4">{location.name}</h3>
                <div className="space-y-3 text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 text-[#4DB3F6] flex-shrink-0" />
                    <div>
                      <p>{location.address}</p>
                      <p>
                        {location.city}
                        {location.state && `, ${location.state}`}
                        {location.country && `, ${location.country}`}
                      </p>
                    </div>
                  </div>
                  {location.phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-[#4DB3F6] flex-shrink-0" />
                      <a href={`tel:${location.phone}`} className="hover:text-[#005EAB]">
                        {location.phone}
                      </a>
                    </div>
                  )}
                  {location.email && (
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-[#4DB3F6] flex-shrink-0" />
                      <a href={`mailto:${location.email}`} className="hover:text-[#005EAB]">
                        {location.email}
                      </a>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

