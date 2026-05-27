import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"
import { projects } from "@/lib/projects-data"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PhoneMockup } from "@/components/phone-mockup"

export const metadata = {
  title: "Proyectos | Secretum Software",
  description: "Explora nuestro portfolio de proyectos de desarrollo de software. Aplicaciones móviles, web y sistemas a medida.",
}

export default function ProyectosPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
              Nuestro Portfolio
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Proyectos que Transforman Ideas en Realidad
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg text-pretty">
              Cada proyecto es una historia de colaboración, innovación y excelencia técnica. 
              Descubre cómo hemos ayudado a nuestros clientes a alcanzar sus objetivos.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/proyectos/${project.slug}`}
                className="group relative p-6 bg-card border border-border rounded-3xl hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <PhoneMockup appScreenColor={project.appScreenColor} size="sm" className="mb-6" />

                {/* Project Info */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </span>
                  </div>
                  
                  <h2 className="font-semibold text-xl mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
