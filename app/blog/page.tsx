import Link from "next/link"
import { blogPosts } from "@/lib/blog-data"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Blog | Secretum Software",
  description: "Artículos sobre desarrollo de software, diseño UX, y tendencias tecnológicas.",
}

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Compartimos conocimiento, experiencias y tendencias del mundo del desarrollo de software.
            </p>
          </div>

          {/* Masonry-style grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {blogPosts.map((post, index) => {
              const isLarge = post.size === "large"
              const isMedium = post.size === "medium"
              
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className={`group block ${
                    isLarge ? "md:col-span-2 lg:col-span-2" : ""
                  } ${isMedium && index === 1 ? "md:row-span-2" : ""}`}
                >
                  <article className={`
                    relative overflow-hidden rounded-2xl border border-border bg-card 
                    transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5
                    ${isLarge ? "h-[280px] md:h-[320px]" : ""}
                    ${isMedium ? "h-[240px] md:h-[280px]" : ""}
                    ${post.size === "small" ? "h-[200px] md:h-[220px]" : ""}
                  `}>
                    {/* Background gradient based on category */}
                    <div className={`
                      absolute inset-0 opacity-20
                      ${post.category === "Desarrollo" ? "bg-gradient-to-br from-primary/40 to-transparent" : ""}
                      ${post.category === "Diseño" ? "bg-gradient-to-br from-pink-500/40 to-transparent" : ""}
                      ${post.category === "Backend" ? "bg-gradient-to-br from-orange-500/40 to-transparent" : ""}
                      ${post.category === "Móvil" ? "bg-gradient-to-br from-purple-500/40 to-transparent" : ""}
                      ${post.category === "Seguridad" ? "bg-gradient-to-br from-red-500/40 to-transparent" : ""}
                    `} />
                    
                    {/* Content */}
                    <div className="relative h-full p-5 md:p-6 flex flex-col justify-between">
                      <div>
                        <span className={`
                          inline-block px-2.5 py-1 rounded-full text-xs font-medium mb-3
                          ${post.category === "Desarrollo" ? "bg-primary/20 text-primary" : ""}
                          ${post.category === "Diseño" ? "bg-pink-500/20 text-pink-400" : ""}
                          ${post.category === "Backend" ? "bg-orange-500/20 text-orange-400" : ""}
                          ${post.category === "Móvil" ? "bg-purple-500/20 text-purple-400" : ""}
                          ${post.category === "Seguridad" ? "bg-red-500/20 text-red-400" : ""}
                        `}>
                          {post.category}
                        </span>
                        
                        <h2 className={`
                          font-bold text-foreground group-hover:text-primary transition-colors mb-2
                          ${isLarge ? "text-xl md:text-2xl" : "text-lg md:text-xl"}
                        `}>
                          {post.title}
                        </h2>
                        
                        <p className={`
                          text-muted-foreground line-clamp-2
                          ${isLarge ? "text-base" : "text-sm"}
                        `}>
                          {post.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center">
                            <span className="text-xs font-medium">
                              {post.author.split(" ").map(n => n[0]).join("")}
                            </span>
                          </div>
                          <span className="text-sm text-muted-foreground">{post.author}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{post.date}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              )
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
