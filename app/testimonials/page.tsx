import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { getTestimonials } from "@/lib/api"

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials().catch(() => [])

  return (
    <main className="min-h-screen">
      <Navigation />
      <section className="pt-20 py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#F5F7FA]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#005EAB] mb-4">Patient Testimonials</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] mx-auto mb-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial: any) => (
              <Card key={testimonial._id} className="p-6 border-[#4DB3F6]/20 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.comment}"</p>
                <p className="font-semibold text-[#005EAB]">{testimonial.name}</p>
                {testimonial.date && (
                  <p className="text-sm text-muted-foreground">
                    {new Date(testimonial.date).toLocaleDateString()}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

