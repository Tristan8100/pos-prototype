import { GalleryVerticalEnd } from "lucide-react"
import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2 bg-background">
      {/* Left Side: Form */}
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-bold tracking-tight text-xl">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <GalleryVerticalEnd className="size-5" />
            </div>
            VEENPOS
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>

      {/* Right Side: Image + SVG Overlay */}
      <div className="relative hidden lg:block overflow-hidden bg-muted">
        {/* The Actual Drink Image */}
        <img
          src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1200&auto=format&fit=crop"
          alt="Milky Drink"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/20 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent opacity-90" />

        <div className="absolute inset-0 opacity-[0.15] [mask-image:linear-gradient(to_bottom,white,transparent)]">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>

        <div className="absolute bottom-10 left-10 right-10 p-8 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md text-white shadow-2xl">
          <p className="text-lg font-medium leading-relaxed">
            "The most efficient way to manage your cafe inventory and menu items in one unified dashboard."
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/80" />
            <div>
              <p className="text-sm font-bold">Veenpos</p>
              <p className="text-xs text-white/60">Inventory & Production Control</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}