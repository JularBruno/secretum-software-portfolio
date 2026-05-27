import { cn } from "@/lib/utils"

interface PhoneMockupProps {
  appScreenColor: string
  size?: "sm" | "md" | "lg"
  className?: string
}

export function PhoneMockup({ appScreenColor, size = "md", className }: PhoneMockupProps) {
  const sizeClasses = {
    sm: "w-32",
    md: "w-48",
    lg: "w-64"
  }

  return (
    <div className={cn("relative mx-auto", sizeClasses[size], className)}>
      {/* Phone frame */}
      <div className="relative bg-gray-900 rounded-[2.5rem] p-2 shadow-2xl">
        {/* Phone screen */}
        <div className={cn("relative bg-gradient-to-br rounded-[2rem] overflow-hidden aspect-[9/19]", appScreenColor)}>
          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 h-6 bg-black/20 flex items-center justify-center">
            <div className="w-16 h-4 bg-black rounded-full" />
          </div>
          
          {/* App content mockup */}
          <div className="absolute inset-0 p-4 pt-8">
            <div className="w-16 h-2 bg-white/40 rounded mb-2" />
            <div className="w-24 h-2 bg-white/20 rounded mb-4" />
            
            <div className="space-y-3">
              <div className="w-full h-8 bg-white/10 rounded-lg" />
              <div className="w-full h-8 bg-white/10 rounded-lg" />
              <div className="w-3/4 h-8 bg-white/10 rounded-lg" />
            </div>
            
            <div className="absolute bottom-4 left-4 right-4">
              <div className="w-full h-10 bg-white/30 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Reflection */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-4 bg-primary/10 blur-xl rounded-full" />
    </div>
  )
}
