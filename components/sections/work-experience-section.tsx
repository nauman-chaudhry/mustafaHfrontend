import { Card } from "@/components/ui/card"
import { Briefcase, MapPin, Calendar } from "lucide-react"

interface WorkExperience {
  _id: string
  title: string
  organization: string
  location?: string
  yearFrom: string
  yearTo?: string
  isCurrent: boolean
  description?: string
}

interface WorkExperienceSectionProps {
  experiences: WorkExperience[]
}

export function WorkExperienceSection({ experiences }: WorkExperienceSectionProps) {
  if (experiences.length === 0) return null

  return (
    <section id="work-experience" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#F5F7FA]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#005EAB] mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] mx-auto mb-6"></div>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <Card key={exp._id} className="p-8 border-[#4DB3F6]/20 hover:shadow-xl transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <Briefcase className="w-6 h-6 text-[#4DB3F6] mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-2xl font-semibold text-[#005EAB]">{exp.title}</h3>
                      <p className="text-xl text-[#0074C7] font-medium mt-1">{exp.organization}</p>
                      {exp.location && (
                        <div className="flex items-center gap-2 text-muted-foreground mt-2">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-muted-foreground mt-3 ml-9">{exp.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground ml-9 md:ml-0">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">
                    {exp.yearFrom} - {exp.isCurrent || !exp.yearTo ? 'Present' : exp.yearTo}
                  </span>
                  {exp.isCurrent && (
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      Current
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

