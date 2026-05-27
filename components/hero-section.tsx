"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle } from "lucide-react"

export function HeroSection() {
  const whatsappNumber = "5491112345678" // Replace with actual WhatsApp number
  const whatsappMessage = encodeURIComponent("¡Hola! Me interesa iniciar un proyecto con Secretum Software.")

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-4">
              <p className="text-primary font-medium tracking-wide uppercase text-sm">
                Desarrollo de Software a Medida
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                Transformamos tus ideas en{" "}
                <span className="text-primary">soluciones digitales</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty">
                Somos un equipo de desarrolladores apasionados por crear software de alta calidad. 
                Desde aplicaciones móviles hasta sistemas web complejos, hacemos realidad tu visión.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="gap-2 text-base"
                asChild
              >
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Iniciar Proyecto
                </a>
              </Button>
              <Button variant="outline" size="lg" className="gap-2 text-base" asChild>
                <a href="#proyectos">
                  Ver Proyectos
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative order-1 lg:order-2">
            <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
              {/* Decorative elements */}
              <div className="absolute inset-0 bg-primary/10 rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-primary/5 rounded-3xl -rotate-3" />
              
              {/* Main image container */}
              <div className="relative bg-card border border-border rounded-3xl overflow-hidden aspect-square">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 via-primary/10 to-transparent flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-primary mb-2">S</div>
                    <div className="text-lg font-semibold text-primary">Secretum</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges - Desktop only */}
            <div className="hidden lg:block absolute -left-8 top-1/4 bg-card border border-border rounded-2xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">5+</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Años de</p>
                  <p className="text-xs text-muted-foreground">Experiencia</p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block absolute -right-4 bottom-1/4 bg-card border border-border rounded-2xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">50+</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">Proyectos</p>
                  <p className="text-xs text-muted-foreground">Completados</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-12 lg:mt-16">
          <a href="#stats" className="animate-bounce">
            <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
              <div className="w-1 h-3 bg-muted-foreground/50 rounded-full" />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
