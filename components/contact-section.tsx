"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { MessageCircle } from "lucide-react"

export function ContactSection() {
  const [fullName, setFullName] = useState("")
  const [description, setDescription] = useState("")
  
  const whatsappNumber = "5491112345678" // Replace with actual WhatsApp number

  const handleWhatsAppClick = () => {
    const message = `¡Hola! Soy ${fullName || "un visitante de su web"}.\n\n${description || "Me gustaría más información sobre sus servicios."}`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank")
  }

  return (
    <section id="contacto" className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
            Contacto
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Iniciemos tu Proyecto
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            ¿Tienes una idea en mente? Estamos listos para escucharte y convertirla en realidad.
            Contáctanos y recibe una consulta gratuita.
          </p>
        </div>

        <Card className="bg-card border-border">
          <CardContent className="p-6 md:p-8">
            <form 
              onSubmit={(e) => {
                e.preventDefault()
                handleWhatsAppClick()
              }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-base font-semibold">
                  Nombre Completo
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Tu nombre completo"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-12 text-base bg-background border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-base font-semibold">
                  Cuéntanos sobre tu proyecto
                </Label>
                <Textarea
                  id="description"
                  placeholder="Describe tu idea, los objetivos que tienes en mente, y cualquier detalle que consideres importante..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[180px] text-base bg-background border-border resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full h-14 text-lg gap-3"
              >
                <MessageCircle className="h-6 w-6" />
                Enviar por WhatsApp
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
