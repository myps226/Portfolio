import Link from "next/link"

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-background via-secondary/40 to-background border-b border-border/50">
      <div className="relative w-full h-80 overflow-hidden bg-muted">
        <img
          src="/urban-city-skyline-design.jpg"
          alt="Urban design and cityscape"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
          <div className="space-y-4">
            <div className="inline-flex items-center rounded-full bg-accent/15 px-4 py-2">
              <span className="text-sm font-semibold text-accent">✨ Urban Designer</span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-5xl leading-tight">
              Designing Cities for Better Living
            </h1>
          </div>
          <p className="text-lg text-foreground/70 leading-relaxed">
            Urban design strategist with expertise in sustainable planning, public spaces, and community-centered
            development. Master&apos;s focus on creating inclusive environments that enhance quality of life.
          </p>
          <div className="flex flex-wrap gap-4 pt-4 justify-center">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
            >
              View Projects
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border-2 border-primary/30 bg-background px-8 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-primary/10 hover:border-primary/60 active:scale-95"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
