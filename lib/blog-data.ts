export interface BlogPost {
  slug: string
  title: string
  description: string
  image: string
  date: string
  author: string
  authorRole: string
  category: string
  size: "large" | "medium" | "small"
  content: {
    type: "paragraph" | "heading" | "subheading" | "quote" | "list"
    text?: string
    items?: string[]
  }[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: "tendencias-desarrollo-web-2024",
    title: "Tendencias en Desarrollo Web para 2024",
    description: "Exploramos las tecnologías y metodologías que están transformando la industria del desarrollo web este año.",
    image: "/blog/web-trends.jpg",
    date: "15 Mar 2024",
    author: "Carlos Mendoza",
    authorRole: "Lead Developer",
    category: "Desarrollo",
    size: "large",
    content: [
      { type: "paragraph", text: "El desarrollo web continúa evolucionando a un ritmo acelerado. En 2024, vemos tendencias que no solo mejoran la experiencia del usuario, sino que también optimizan el proceso de desarrollo." },
      { type: "heading", text: "Inteligencia Artificial en el Desarrollo" },
      { type: "paragraph", text: "La IA se ha convertido en una herramienta fundamental para los desarrolladores. Desde la generación de código hasta la optimización de rendimiento, las herramientas basadas en IA están transformando cómo construimos aplicaciones." },
      { type: "subheading", text: "Herramientas destacadas" },
      { type: "list", items: ["GitHub Copilot para asistencia de código", "Vercel v0 para generación de UI", "ChatGPT para debugging y documentación"] },
      { type: "heading", text: "Server Components y el futuro de React" },
      { type: "paragraph", text: "Los React Server Components han madurado significativamente, permitiendo una mejor separación entre lógica de servidor y cliente, resultando en aplicaciones más rápidas y eficientes." },
      { type: "quote", text: "El futuro del desarrollo web está en encontrar el balance perfecto entre rendimiento y experiencia de desarrollo." },
      { type: "heading", text: "Edge Computing" },
      { type: "paragraph", text: "La computación en el edge permite ejecutar código más cerca del usuario, reduciendo latencia y mejorando la experiencia. Plataformas como Vercel y Cloudflare están liderando esta revolución." },
    ]
  },
  {
    slug: "importancia-ux-aplicaciones-moviles",
    title: "La Importancia del UX en Apps Móviles",
    description: "Por qué una buena experiencia de usuario es crucial para el éxito de tu aplicación móvil.",
    image: "/blog/ux-mobile.jpg",
    date: "10 Mar 2024",
    author: "Ana García",
    authorRole: "UX Designer",
    category: "Diseño",
    size: "medium",
    content: [
      { type: "paragraph", text: "En un mercado saturado de aplicaciones móviles, la experiencia de usuario se ha convertido en el factor diferenciador más importante. Una app con excelente funcionalidad pero mala UX está destinada al fracaso." },
      { type: "heading", text: "Primeras impresiones" },
      { type: "paragraph", text: "Los usuarios deciden en los primeros 3 segundos si una app vale la pena. El onboarding, la velocidad de carga y la claridad visual son fundamentales." },
      { type: "heading", text: "Principios de diseño móvil" },
      { type: "list", items: ["Diseño thumb-friendly", "Navegación intuitiva", "Feedback visual inmediato", "Consistencia en toda la app"] },
      { type: "quote", text: "El mejor diseño es invisible. El usuario no debería pensar en cómo usar tu app." },
    ]
  },
  {
    slug: "optimizacion-rendimiento-nextjs",
    title: "Optimización de Rendimiento en Next.js",
    description: "Técnicas avanzadas para mejorar el rendimiento de tus aplicaciones Next.js.",
    image: "/blog/nextjs-perf.jpg",
    date: "5 Mar 2024",
    author: "Carlos Mendoza",
    authorRole: "Lead Developer",
    category: "Desarrollo",
    size: "medium",
    content: [
      { type: "paragraph", text: "Next.js ofrece muchas optimizaciones out-of-the-box, pero hay técnicas adicionales que pueden llevar tu aplicación al siguiente nivel." },
      { type: "heading", text: "Image Optimization" },
      { type: "paragraph", text: "El componente Image de Next.js es poderoso, pero configurarlo correctamente es clave. Usa formatos modernos como WebP y AVIF, y siempre define width y height." },
      { type: "heading", text: "Code Splitting inteligente" },
      { type: "paragraph", text: "Utiliza dynamic imports para cargar componentes pesados solo cuando se necesitan. Esto reduce significativamente el bundle inicial." },
      { type: "list", items: ["Lazy loading de componentes", "Prefetching de rutas", "Optimización de fuentes", "Caching agresivo"] },
    ]
  },
  {
    slug: "guia-apis-rest",
    title: "Guía Completa de APIs REST",
    description: "Todo lo que necesitas saber para diseñar e implementar APIs RESTful robustas.",
    image: "/blog/api-rest.jpg",
    date: "28 Feb 2024",
    author: "Miguel Torres",
    authorRole: "Backend Developer",
    category: "Backend",
    size: "small",
    content: [
      { type: "paragraph", text: "Las APIs REST son la columna vertebral de las aplicaciones modernas. Un diseño sólido facilita la integración y el mantenimiento a largo plazo." },
      { type: "heading", text: "Principios fundamentales" },
      { type: "list", items: ["Recursos bien definidos", "Verbos HTTP apropiados", "Códigos de estado correctos", "Versionado de API"] },
      { type: "heading", text: "Seguridad" },
      { type: "paragraph", text: "Nunca subestimes la seguridad. Implementa autenticación robusta, rate limiting y validación de inputs en todas tus APIs." },
    ]
  },
  {
    slug: "react-native-vs-flutter",
    title: "React Native vs Flutter en 2024",
    description: "Comparativa actualizada entre los dos frameworks más populares para desarrollo móvil.",
    image: "/blog/rn-flutter.jpg",
    date: "20 Feb 2024",
    author: "Ana García",
    authorRole: "UX Designer",
    category: "Móvil",
    size: "small",
    content: [
      { type: "paragraph", text: "La batalla entre React Native y Flutter continúa. Ambos frameworks han evolucionado significativamente y cada uno tiene sus fortalezas." },
      { type: "heading", text: "React Native" },
      { type: "paragraph", text: "Ideal si tu equipo ya conoce React. El ecosistema es maduro y la comunidad es enorme. La nueva arquitectura ha mejorado significativamente el rendimiento." },
      { type: "heading", text: "Flutter" },
      { type: "paragraph", text: "Ofrece mejor rendimiento out-of-the-box y widgets altamente personalizables. Dart puede tener una curva de aprendizaje, pero el hot reload es excepcional." },
      { type: "quote", text: "La mejor herramienta es la que tu equipo puede usar efectivamente." },
    ]
  },
  {
    slug: "seguridad-aplicaciones-web",
    title: "Seguridad en Aplicaciones Web Modernas",
    description: "Mejores prácticas y vulnerabilidades comunes que todo desarrollador debe conocer.",
    image: "/blog/security.jpg",
    date: "15 Feb 2024",
    author: "Miguel Torres",
    authorRole: "Backend Developer",
    category: "Seguridad",
    size: "small",
    content: [
      { type: "paragraph", text: "La seguridad no es opcional. Cada aplicación web es un objetivo potencial y las consecuencias de una brecha pueden ser devastadoras." },
      { type: "heading", text: "OWASP Top 10" },
      { type: "paragraph", text: "Familiarízate con las vulnerabilidades más comunes: injection, broken authentication, XSS, y más. La prevención comienza con el conocimiento." },
      { type: "list", items: ["SQL Injection", "Cross-Site Scripting (XSS)", "CSRF", "Broken Access Control"] },
      { type: "heading", text: "Herramientas de auditoría" },
      { type: "paragraph", text: "Usa herramientas automatizadas como OWASP ZAP, Snyk, y npm audit para detectar vulnerabilidades en tu código y dependencias." },
    ]
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug)
}
