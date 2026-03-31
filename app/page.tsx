"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  Store, 
  BarChart3, 
  Users2, 
  Zap, 
  ShieldCheck, 
  Globe,
  ChevronRight,
  Play,
  LayoutDashboard
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans selection:bg-primary/30">
      {/* NAVIGATION */}
      <header className="px-6 lg:px-12 h-20 flex items-center justify-between sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40">
        <div className="flex items-center gap-2.5 font-bold text-xl tracking-tighter">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <LayoutDashboard className="size-5" />
          </div>
          VEENPOS<span className="text-primary">.</span>
        </div>
        
        <nav className="hidden md:flex gap-8 items-center text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
          <Link href="#" className="hover:text-foreground transition-colors">Franchise</Link>
          <Link href="#" className="hover:text-foreground transition-colors">Pricing</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm" className="hidden sm:flex text-muted-foreground hover:text-foreground">
              Sign in
            </Button>
          </Link>
          <Link href="/login">
            <Button size="sm" className="rounded-full px-5 font-semibold shadow-md shadow-primary/10">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
          {/* Background Image & Effects */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop" 
              className="w-full h-full object-cover opacity-30 brightness-[0.8]"
              alt="VEENPOS Cafe Environment"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
          </div>

          {/* MESH PATTERN OVERLAY */}
          <div className="absolute inset-0 z-0 opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="mesh-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#mesh-grid)" />
            </svg>
          </div>

          <div className="container relative z-10 px-6 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-6 duration-1000 ease-in-out">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1 text-xs font-semibold text-primary mb-6 backdrop-blur-md">
              <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Next-Gen Multi-Tenant POS
            </div>

            {/* REFINED SMALLER TITLE */}
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl leading-[1.1] mb-6">
              A Multi-Tenant POS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Start Now</span>
            </h1>

            <p className="max-w-[600px] text-muted-foreground text-base sm:text-lg leading-relaxed mb-10">
              VEENPOS simplifies complex operations. Manage hundreds of branches, 
              live inventory, and multi-tenant data sets with effortless precision.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Link href="/login">
                <Button size="lg" className="h-12 px-8 rounded-full text-sm font-bold group bg-primary hover:bg-primary/90 transition-all">
                  Launch Dashboard
                  <ChevronRight className="ml-1.5 size-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-12 px-8 rounded-full text-sm font-bold bg-background/50 border-border/60 hover:bg-muted/50 backdrop-blur-sm">
                <Play className="mr-2 size-3.5 fill-current" />
                Live Demo
              </Button>
            </div>
          </div>
        </section>

        {/* STATS STRIP */}
        <section className="border-y border-border/50 bg-muted/20 py-8">
           <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatItem label="Active Tenants" value="500+" />
              <StatItem label="Daily Volume" value="$2.4M" />
              <StatItem label="Sync Speed" value="<200ms" />
              <StatItem label="Uptime SL" value="99.99%" />
           </div>
        </section>

        {/* FEATURES GRID */}
        <section id="features" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <FeatureCard 
                icon={<Globe className="size-5" />}
                title="Cross-Branch Sync"
                desc="Update seasonal menus across all locations in one click."
              />
              <FeatureCard 
                icon={<BarChart3 className="size-5" />}
                title="Franchise Analytics"
                desc="Real-time performance ranking for every storefront."
              />
              <FeatureCard 
                icon={<ShieldCheck className="size-5" />}
                title="Tenant Security"
                desc="Hardware-level isolation for mission-critical data."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/40 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="font-bold text-lg tracking-tighter">
             VEENPOS<span className="text-primary">.</span>
           </div>
           <p className="text-xs text-muted-foreground">
             Designed for the modern franchise. © 2026 VEEN Systems.
           </p>
           <Link href="/login" className="text-xs font-bold text-primary hover:underline">
             Access Portal
           </Link>
        </div>
      </footer>
    </div>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="text-center md:text-left">
      <p className="text-xl font-bold tracking-tight">{value}</p>
      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">{label}</p>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-8 rounded-3xl border border-border/50 bg-card/50 hover:border-primary/30 transition-all group">
      <div className="mb-4 rounded-xl bg-primary/10 p-3 w-fit text-primary">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
}