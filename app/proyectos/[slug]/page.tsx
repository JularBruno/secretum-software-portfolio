import { notFound } from "next/navigation"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Target, Lightbulb, Wrench, TrendingUp } from "lucide-react"
import { projects, getProjectBySlug } from "@/lib/projects-data"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProjectCTA } from "@/components/project-cta"
import { PhoneMockup } from "@/components/phone-mockup"

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  
  if (!project) {
    return { title: "Proyecto no encontrado" }
  }

  return {
    title: `${project.title} | Secretum Software`,
    description: project.description,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const sections = [
    { 
      title: "El Problema", 
      content: project.problema, 
      icon: Target,
      iconBg: "bg-red-500/10",
      iconColor: "text-red-500"
    },
    { 
      title: "El Objetivo", 
      content: project.objetivo, 
      icon: Lightbulb,
      iconBg: "bg-amber-500/10",
      iconColor: "text-amber-500"
    },
    { 
      title: "La Solución", 
      content: project.solucion, 
      icon: Wrench,
      iconBg: "bg-primary/10",
      iconColor: "text-primary"
    },
    { 
      title: "El Resultado", 
      content: project.resultado, 
      icon: TrendingUp,
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-500"
    },
  ]

  return (
    <>
      <Header />
      <main className="pt-32 pb-8">
        {/* Back Button */}
        <div className="max-w-6xl mx-auto px-4 mb-8">
          <Button asChild variant="ghost" className="rounded-full">
            <Link href="/proyectos">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a Proyectos
            </Link>
          </Button>
        </div>

        {/* Project Header Card */}
        <section className="px-4 mb-16">
          <div className="max-w-6xl mx-auto">
            <div className="bg-card border border-border rounded-3xl p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <Badge variant="secondary" className="mb-4">
                    {project.category}
                  </Badge>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    {project.title}
                  </h1>
                  <p className="text-muted-foreground text-lg mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 text-sm bg-primary/10 text-primary rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex justify-center">
                  <PhoneMockup appScreenColor={project.appScreenColor} size="lg" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem, Objective, Solution, Result Sections */}
        <section className="px-4 mb-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sections.map((section, index) => {
                const Icon = section.icon
                return (
                  <div
                    key={index}
                    className="bg-card border border-border rounded-2xl p-6 md:p-8"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${section.iconBg} flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${section.iconColor}`} />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
                        <p className="text-muted-foreground leading-relaxed">
                          {section.content}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Screenshots Section */}
        <section className="px-4 mb-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              Capturas del Proyecto
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {project.screenshots.map((screenshot, index) => (
                <div
                  key={index}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300"
                >
                  {/* Screenshot placeholder */}
                  <div className={`aspect-[4/3] bg-gradient-to-br ${project.appScreenColor} relative`}>
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="text-white/80 text-center p-4">
                        <div className="w-12 h-12 mx-auto mb-2 bg-white/20 rounded-xl flex items-center justify-center">
                          <span className="text-2xl font-bold">{index + 1}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium mb-1 group-hover:text-primary transition-colors">
                      {screenshot.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {screenshot.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project CTA */}
        <ProjectCTA />
      </main>
      <Footer />
    </>
  )
}
