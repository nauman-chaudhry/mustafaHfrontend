"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin } from "lucide-react"
import { useState, useEffect } from "react"
import { getContact, submitContact } from "@/lib/api"
import { toast } from "sonner"

export default function ContactPage() {
  const [contact, setContact] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  useEffect(() => {
    getContact()
      .then(setContact)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await submitContact(formData)
      toast.success("Message sent successfully!")
      setFormData({ name: "", email: "", message: "" })
    } catch (error) {
      toast.error("Failed to send message. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <section className="pt-20 py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#F5F7FA]">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#005EAB] mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              For professional inquiries and consultations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {contact && (
              <Card className="p-8 border-[#4DB3F6]/20 shadow-xl bg-white">
                <div className="space-y-8">
                  {contact.email && (
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#4DB3F6] to-[#0074C7] flex items-center justify-center">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#005EAB] mb-1">Email</h3>
                        <a href={`mailto:${contact.email}`} className="text-muted-foreground hover:text-[#005EAB]">
                          {contact.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {contact.phone && (
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#4DB3F6] to-[#0074C7] flex items-center justify-center">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#005EAB] mb-1">Phone</h3>
                        <a href={`tel:${contact.phone}`} className="text-muted-foreground hover:text-[#005EAB]">
                          {contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {contact.address && (
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#4DB3F6] to-[#0074C7] flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#005EAB] mb-1">Location</h3>
                        <p className="text-muted-foreground">{contact.address}</p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            )}

            <Card className="p-8 border-[#4DB3F6]/20 shadow-xl bg-white">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-[#4DB3F6] to-[#0074C7] hover:opacity-90 text-white"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      <footer className="mt-20 text-center text-sm text-muted-foreground pb-8">
        <p>© 2025 Dr. Mustafa A. Hammad, MD. All rights reserved.</p>
      </footer>
    </main>
  )
}

