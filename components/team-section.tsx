"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Github, Linkedin, Twitter } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const teamMembers = [
  {
    name: "Bruno Jular",
    role: "Full Stack Developer",
    // image: "/team/carlos.jpg",
    image: "https://media.licdn.com/dms/image/v2/D4D35AQGmmohzuO4GwQ/profile-framedphoto-shrink_400_400/B4DZ5l_qFHGcAU-/0/1779827647221?e=1780520400&v=beta&t=O3SS1t7uHC-3I3GhQvml_AtzwduHg0rmfH2XSrqigD0",
    bio: "Especialista en arquitectura de software y desarrollo backend.",
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  },
  {
    name: "Agustin Velez",
    role: "Frontend Developer",
    image: "https://media.licdn.com/dms/image/v2/D4D35AQF706IhkEpHsg/profile-framedphoto-shrink_800_800/B4DZ5GBAffKMAg-/0/1779291130155?e=1780520400&v=beta&t=GmnH-wz1kRWLmoZhG1N0RNon992XNY11lXoLUPrs_Wc",
    bio: "Apasionada por crear interfaces de usuario intuitivas y accesibles.",
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  },
  {
    name: "Andrés López",
    role: "Mobile Developer",
    // image: "/team/andres.jpg",
    bio: "Experto en desarrollo de aplicaciones móviles nativas y multiplataforma.",
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  },
  {
    name: "Laura Martínez",
    role: "UI/UX Designer",
    // image: "/team/laura.jpg",
    bio: "Diseñadora con enfoque en experiencias de usuario memorables.",
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  },
]

function TeamCard({ member, index }: { member: typeof teamMembers[0]; index: number }) {
  return (
    <Card
      key={index}
      className="group bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden h-full"
    >
      <CardContent className="p-6">
        {/* Avatar */}
        <div className="relative w-24 h-24 mx-auto mb-4">
          <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary">
            {member.image ? (
				<img
				src={member.image}
				alt=""
				className="w-full h-full object-cover rounded-full"
				/>
			) : (
				member.name
				.split(" ")
				.map((n) => n[0])
				.join("")
			)}
          </div>
          <div className="absolute inset-0 rounded-full border-2 border-primary/20 group-hover:border-primary/40 transition-colors" />
        </div>

        {/* Info */}
        <div className="text-center">
          <h3 className="font-semibold text-lg">{member.name}</h3>
          <p className="text-primary text-sm mb-3">{member.role}</p>
          <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>

          {/* Social Links */}
          <div className="flex justify-center gap-3">
            <a
              href={member.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={member.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={member.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function TeamSection() {
  return (
    <section id="equipo" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">
            Nuestro Equipo
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Conoce a los Expertos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Un equipo multidisciplinario comprometido con la excelencia y la innovación. 
            Cada proyecto es una oportunidad para superar expectativas.
          </p>
        </div>

        {/* Mobile Carousel */}
        <div className="block sm:hidden">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {teamMembers.map((member, index) => (
                <CarouselItem key={index} className="pl-4 basis-[85%]">
                  <TeamCard member={member} index={index} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-6">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
        </div>

        {/* Desktop Grid */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <TeamCard key={index} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
