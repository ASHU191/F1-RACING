import { Link } from 'react-router-dom';
import { ChevronRight, Play, Zap } from 'lucide-react';
import { StatCounter } from '@/components/ui/StatCounter';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Speed Lines Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-pulse" />
        <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Large Decorative Number */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 font-racing text-[40vw] font-black text-primary/5 pointer-events-none select-none leading-none">
        1
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 pt-20 lg:pt-0 relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              2024 Season Live
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-racing text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="block text-foreground">The Pinnacle</span>
            <span className="block text-foreground">Of</span>
            <span className="block text-gradient-racing">Motorsport</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Experience the world's fastest racing series. Where legends are made, 
            records are broken, and every millisecond counts.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-16 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Link
              to="/standings"
              className="btn-racing inline-flex items-center gap-2 px-8 py-4 rounded-sm font-racing text-lg group"
            >
              <Zap className="w-5 h-5" />
              View Standings
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/calendar"
              className="btn-ghost-racing inline-flex items-center gap-2 px-8 py-4 rounded-sm font-racing text-lg group"
            >
              <Play className="w-5 h-5" />
              Race Calendar
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-border/50 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <StatCounter value={24} label="Races" />
            <StatCounter value={10} label="Teams" />
            <StatCounter value={20} label="Drivers" />
            <StatCounter value={370} suffix="+" label="km/h Top Speed" />
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
