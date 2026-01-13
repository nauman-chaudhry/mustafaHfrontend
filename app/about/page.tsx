import { Navigation } from "@/components/navigation"
import { AboutSection } from "@/components/sections/about-section"
import { getAbout } from "@/lib/api"

export default async function AboutPage() {
  const about = await getAbout().catch(() => null)

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        {about ? <AboutSection data={about} /> : <div className="p-20 text-center">Content not available</div>}
      </div>
    </main>
  )
}

