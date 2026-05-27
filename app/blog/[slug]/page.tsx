import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { blogPosts, getBlogPost } from "@/lib/blog-data"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProjectCTA } from "@/components/project-cta"

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  
  if (!post) {
    return { title: "Artículo no encontrado" }
  }

  return {
    title: `${post.title} | Secretum Software Blog`,
    description: post.description,
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-28 pb-20">
        {/* Hero Section with Full Image */}
        <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] mb-8">
          <div className={`
            absolute inset-0
            ${post.category === "Desarrollo" ? "bg-gradient-to-br from-primary/30 via-primary/10 to-background" : ""}
            ${post.category === "Diseño" ? "bg-gradient-to-br from-pink-500/30 via-pink-500/10 to-background" : ""}
            ${post.category === "Backend" ? "bg-gradient-to-br from-orange-500/30 via-orange-500/10 to-background" : ""}
            ${post.category === "Móvil" ? "bg-gradient-to-br from-purple-500/30 via-purple-500/10 to-background" : ""}
            ${post.category === "Seguridad" ? "bg-gradient-to-br from-red-500/30 via-red-500/10 to-background" : ""}
          `} />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          
          {/* Back button */}
          <div className="absolute top-6 left-4 md:left-8 z-10">
            <Link 
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors bg-background/80 backdrop-blur-sm px-3 py-2 rounded-full border border-border"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al blog
            </Link>
          </div>

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 px-4 md:px-8 pb-8">
            <div className="max-w-4xl mx-auto">
              <span className={`
                inline-block px-3 py-1 rounded-full text-sm font-medium mb-4
                ${post.category === "Desarrollo" ? "bg-primary/20 text-primary" : ""}
                ${post.category === "Diseño" ? "bg-pink-500/20 text-pink-400" : ""}
                ${post.category === "Backend" ? "bg-orange-500/20 text-orange-400" : ""}
                ${post.category === "Móvil" ? "bg-purple-500/20 text-purple-400" : ""}
                ${post.category === "Seguridad" ? "bg-red-500/20 text-red-400" : ""}
              `}>
                {post.category}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
                {post.title}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                {post.description}
              </p>
            </div>
          </div>
        </div>

        {/* Author and Date */}
        <div className="px-4 md:px-8 mb-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 py-6 border-y border-border">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <span className="text-lg font-semibold">
                  {post.author.split(" ").map(n => n[0]).join("")}
                </span>
              </div>
              <div>
                <p className="font-medium text-foreground">{post.author}</p>
                <p className="text-sm text-muted-foreground">{post.authorRole}</p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-sm text-muted-foreground">Publicado</p>
                <p className="font-medium text-foreground">{post.date}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Content */}
        <article className="px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-invert prose-lg max-w-none">
              {post.content.map((block, index) => {
                switch (block.type) {
                  case "paragraph":
                    return (
                      <p key={index} className="text-muted-foreground leading-relaxed mb-6">
                        {block.text}
                      </p>
                    )
                  case "heading":
                    return (
                      <h2 key={index} className="text-2xl md:text-3xl font-bold text-foreground mt-12 mb-4">
                        {block.text}
                      </h2>
                    )
                  case "subheading":
                    return (
                      <h3 key={index} className="text-xl md:text-2xl font-semibold text-foreground mt-8 mb-3">
                        {block.text}
                      </h3>
                    )
                  case "quote":
                    return (
                      <blockquote 
                        key={index} 
                        className="border-l-4 border-primary pl-6 py-2 my-8 italic text-foreground/80 text-xl"
                      >
                        {block.text}
                      </blockquote>
                    )
                  case "list":
                    return (
                      <ul key={index} className="space-y-2 my-6 ml-4">
                        {block.items?.map((item, itemIndex) => (
                          <li 
                            key={itemIndex}
                            className="text-muted-foreground flex items-start gap-3"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )
                  default:
                    return null
                }
              })}
            </div>

            {/* Share section */}
            <div className="mt-16 pt-8 border-t border-border">
              <p className="text-muted-foreground text-center">
                ¿Te gustó este artículo? Compártelo con tu equipo.
              </p>
            </div>
          </div>
        </article>

        {/* CTA Section */}
        <div className="mt-20 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <ProjectCTA />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
