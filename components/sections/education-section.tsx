import { Card } from "@/components/ui/card"
import { GraduationCap, Award, Building2, BookOpen, Shield } from "lucide-react"

interface EducationData {
  undergraduate?: {
    institution: string
    degree: string
    year?: string
    honors?: string
  }
  medicalDegrees?: Array<{
    institution: string
    degree: string
    year?: string
  }>
  residencies?: Array<{
    institution: string
    specialty: string
    yearFrom?: string
    yearTo?: string
  }>
  fellowships?: Array<{
    institution: string
    specialty: string
    yearFrom?: string
    yearTo?: string
  }>
  boardCertifications: Array<{
    name: string
    board: string
  }>
  professionalFellowships?: Array<{
    name: string
    organization: string
  }>
  licenses?: Array<{
    state: string
    type: string
    yearFrom?: string
    yearTo?: string
  }>
}

interface EducationSectionProps {
  data: EducationData
}

export function EducationSection({ data }: EducationSectionProps) {
  return (
    <section id="education" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#005EAB] mb-4">Education & Credentials</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] mx-auto"></div>
        </div>

        <div className="space-y-12">
          {/* Undergraduate */}
          {data.undergraduate && (
            <div>
              <h3 className="text-2xl font-semibold text-[#005EAB] mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6" />
                Undergraduate Education
              </h3>
              <Card className="p-6 border-[#4DB3F6]/20">
                <p className="font-semibold text-lg">{data.undergraduate.degree}</p>
                <p className="text-muted-foreground">{data.undergraduate.institution}</p>
                {data.undergraduate.year && <p className="text-sm text-muted-foreground mt-1">Year: {data.undergraduate.year}</p>}
                {data.undergraduate.honors && (
                  <p className="text-sm font-medium text-[#0074C7] mt-2">{data.undergraduate.honors}</p>
                )}
              </Card>
            </div>
          )}

          {/* Medical Degrees */}
          {data.medicalDegrees && data.medicalDegrees.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold text-[#005EAB] mb-6 flex items-center gap-2">
                <GraduationCap className="w-6 h-6" />
                Medical Degrees
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {data.medicalDegrees.map((degree, index) => (
                  <Card key={index} className="p-6 border-[#4DB3F6]/20 hover:shadow-xl transition-shadow">
                    <p className="font-semibold text-lg">{degree.degree}</p>
                    <p className="text-muted-foreground mt-2">{degree.institution}</p>
                    {degree.year && <p className="text-sm text-muted-foreground mt-2">Class of {degree.year}</p>}
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Residencies */}
          {data.residencies && data.residencies.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold text-[#005EAB] mb-6 flex items-center gap-2">
                <Building2 className="w-6 h-6" />
                Residency Training
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {data.residencies.map((residency, index) => (
                  <Card key={index} className="p-6 border-[#4DB3F6]/20 hover:shadow-xl transition-shadow">
                    <p className="font-semibold text-lg">{residency.specialty}</p>
                    <p className="text-muted-foreground mt-2">{residency.institution}</p>
                    {(residency.yearFrom || residency.yearTo) && (
                      <p className="text-sm text-muted-foreground mt-2">
                        {residency.yearFrom} - {residency.yearTo || 'Present'}
                      </p>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Fellowships */}
          {data.fellowships && data.fellowships.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold text-[#005EAB] mb-6 flex items-center gap-2">
                <Award className="w-6 h-6" />
                Fellowship Training
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {data.fellowships.map((fellowship, index) => (
                  <Card key={index} className="p-6 border-[#4DB3F6]/20 hover:shadow-xl transition-shadow">
                    <p className="font-semibold text-lg">{fellowship.specialty}</p>
                    <p className="text-muted-foreground mt-2">{fellowship.institution}</p>
                    {(fellowship.yearFrom || fellowship.yearTo) && (
                      <p className="text-sm text-muted-foreground mt-2">
                        {fellowship.yearFrom} - {fellowship.yearTo || 'Present'}
                      </p>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Board Certifications */}
          <div>
            <h3 className="text-2xl font-semibold text-[#005EAB] mb-6 flex items-center gap-2">
              <Shield className="w-6 h-6" />
              Board Certifications
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.boardCertifications.map((cert, index) => (
                <Card key={index} className="p-5 border-[#4DB3F6]/20 hover:shadow-lg transition-shadow">
                  <p className="font-semibold text-[#005EAB]">{cert.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">{cert.board}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Professional Fellowships */}
          {data.professionalFellowships && data.professionalFellowships.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold text-[#005EAB] mb-6 flex items-center gap-2">
                <Award className="w-6 h-6" />
                Professional Fellowships
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {data.professionalFellowships.map((fellowship, index) => (
                  <Card key={index} className="p-5 border-[#4DB3F6]/20 hover:shadow-lg transition-shadow">
                    <p className="font-semibold">{fellowship.name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{fellowship.organization}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Licenses */}
          {data.licenses && data.licenses.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold text-[#005EAB] mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6" />
                Medical Licenses
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {data.licenses.map((license, index) => (
                  <Card key={index} className="p-5 border-[#4DB3F6]/20 hover:shadow-lg transition-shadow">
                    <p className="font-semibold">{license.state} - {license.type}</p>
                    {(license.yearFrom || license.yearTo) && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {license.yearFrom} - {license.yearTo || 'Present'}
                      </p>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
