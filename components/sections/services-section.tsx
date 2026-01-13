import { Card } from "@/components/ui/card"
import * as LucideIcons from "lucide-react"

interface Service {
  _id: string
  title: string
  description: string
  icon: string
  order: number
}

interface ServicesSectionProps {
  services: Service[]
}

const iconMap: Record<string, any> = {
  Brain: LucideIcons.Brain,
  Activity: LucideIcons.Activity,
  Moon: LucideIcons.Moon,
  Zap: LucideIcons.Zap,
  Heart: LucideIcons.Heart,
  Stethoscope: LucideIcons.Stethoscope,
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const getIcon = (iconName: string) => {
    return iconMap[iconName] || LucideIcons.Brain
  }

  return (
    <section id="services" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#F5F7FA]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#005EAB] mb-4">Areas of Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Specialized training and extensive experience across multiple neurological subspecialties
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const IconComponent = getIcon(service.icon)
            return (
              <Card
                key={service._id}
                className="p-6 hover:shadow-xl transition-all duration-300 border-[#4DB3F6]/20 hover:border-[#4DB3F6] bg-white group"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4DB3F6] to-[#0074C7] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#005EAB]">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

