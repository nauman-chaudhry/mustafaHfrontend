import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"
import { getNews } from "@/lib/api"

export default async function NewsPage() {
  const news = await getNews().catch(() => [])

  return (
    <main className="min-h-screen">
      <Navigation />
      <section className="pt-20 py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#005EAB] mb-4">News & Notices</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] mx-auto mb-6"></div>
          </div>

          <div className="space-y-6">
            {news.map((item: any) => (
              <Card key={item._id} className="p-8 border-[#4DB3F6]/20 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-semibold text-[#005EAB]">{item.title}</h3>
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#4DB3F6]/10 text-[#005EAB]">
                    {item.type === "notice" ? "Notice" : "News"}
                  </span>
                </div>
                {item.date && (
                  <p className="text-sm text-muted-foreground mb-4">
                    {new Date(item.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                )}
                <p className="text-muted-foreground leading-relaxed mb-4 whitespace-pre-line">{item.content}</p>
                {item.links && item.links.length > 0 && (
                  <div className="space-y-2 mt-4">
                    {item.links.map((link: any, index: number) => (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[#0074C7] hover:text-[#005EAB] transition-colors"
                      >
                        {link.text}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

