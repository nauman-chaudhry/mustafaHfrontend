import { Card } from "@/components/ui/card"

interface AboutData {
  fullBio: string
  professionalBackground: string
  clinicalExperience: Array<{ text: string }>
}

interface AboutSectionProps {
  data: AboutData
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#005EAB] mb-4">About Dr. Hammad</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <Card className="p-8 border-[#4DB3F6]/20 hover:shadow-xl transition-shadow">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-[#005EAB]">Professional Background</h3>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {data.professionalBackground}
              </p>
            </div>
          </Card>

          <Card className="p-8 border-[#4DB3F6]/20 hover:shadow-xl transition-shadow">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-[#005EAB]">Clinical Experience</h3>
              <ul className="space-y-3 text-muted-foreground">
                {data.clinicalExperience.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-[#4DB3F6] mt-2 flex-shrink-0"></span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

