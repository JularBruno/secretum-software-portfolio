"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle } from "lucide-react"

export default function ContactoPage() {
  const [fullName, setFullName] = useState("")
  const [description, setDescription] = useState("")

  const handleWhatsAppSubmit = () => {
    const message = `Hola, soy ${fullName || "un visitante"}.\n\n${description || "Me gustaría hablar sobre un proyecto."}`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/1234567890?text=${encodedMessage}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 pt-32 pb-20 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Contacto
            </h1>
            <p className="text-lg text-muted-foreground">
              Cuéntanos sobre tu proyecto y te responderemos lo antes posible
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
            <div className="space-y-8">
              <div className="space-y-3">
                <label 
                  htmlFor="fullName" 
                  className="block text-lg font-semibold text-foreground"
                >
                  Nombre completo
                </label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Tu nombre"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-14 text-lg bg-background border-border"
                />
              </div>

              <div className="space-y-3">
                <label 
                  htmlFor="description" 
                  className="block text-lg font-semibold text-foreground"
                >
                  Cuéntanos sobre tu proyecto
                </label>
                <Textarea
                  id="description"
                  placeholder="Describe tu idea, los objetivos que tienes en mente, y cualquier detalle que consideres importante..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[200px] text-lg bg-background border-border resize-none"
                />
              </div>

              <Button
                onClick={handleWhatsAppSubmit}
                size="lg"
                className="w-full h-16 text-lg font-semibold bg-[#25D366] hover:bg-[#20bd5a] text-white gap-3"
              >
                <MessageCircle className="w-6 h-6" />
                Hablar por WhatsApp
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Al hacer clic, se abrirá WhatsApp con tu mensaje pre-escrito
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
