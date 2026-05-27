"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Lightbulb, 
  PenTool, 
  Code, 
  TestTube, 
  Rocket, 
  HeadphonesIcon 
} from "lucide-react"

const processSteps = [
  {
    step: 1,
    title: "Descubrimiento",
    description: "Analizamos tus necesidades, objetivos y requisitos del proyecto para entender completamente tu visión.",
    icon: Lightbulb,
    color: "bg-blue-500/10 text-blue-400",
  },
  {
    step: 2,
    title: "Diseño",
    description: "Creamos wireframes y prototipos interactivos para visualizar la solución antes del desarrollo.",
    icon: PenTool,
    color: "bg-pink-500/10 text-pink-400",
  },
  {
    step: 3,
    title: "Desarrollo",
    description: "Construimos tu solución utilizando las mejores prácticas y tecnologías más adecuadas.",
    icon: Code,
    color: "bg-primary/10 text-primary",
  },
  {
    step: 4,
    title: "Testing",
    description: "Realizamos pruebas exhaustivas para garantizar la calidad, seguridad y rendimiento.",
    icon: TestTube,
    color: "bg-yellow-500/10 text-yellow-400",
  },
  {
    step: 5,
    title: "Lanzamiento",
    description: "Desplegamos tu proyecto en producción con monitoreo continuo y optimización.",
    icon: Rocket,
    color: "bg-orange-500/10 text-orange-400",
  },
  {
    step: 6,
    title: "Soporte",
    description: "Brindamos mantenimiento continuo, actualizaciones y soporte técnico post-lanzamiento.",
    icon: HeadphonesIcon,
    color: "bg-green-500/10 text-green-400",
  },
]

export function ProcessSection() {
  return (
    <section className="py-20 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
            Cómo Trabajamos
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Nuestro Proceso
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Un enfoque metodológico y transparente que garantiza resultados excepcionales 
            en cada etapa del proyecto.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
            startIndex: 0,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {processSteps.map((step, index) => (
              <CarouselItem key={index} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                <Card className="h-full bg-card border-border hover:border-primary/30 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center`}>
                        <step.icon className="w-6 h-6" />
                      </div>
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-bold">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-4 mt-8">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
