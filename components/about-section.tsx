export function AboutSection() {
  const expertise = [
    "Urban Planning & Strategy",
    "Public Space Design",
    "Sustainable Development",
    "Community Engagement",
    "Transportation Planning",
    "Heritage Conservation",
  ]

  return (
    <section id="about" className="border-b border-border py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-12">
          {/* Image */}
          <div className="overflow-hidden rounded-lg bg-muted h-96">
            <img src="/architect-urban-planning-workspace.jpg" alt="Urban designer at work" className="h-full w-full object-cover" />
          </div>

          {/* Content */}
          <div className="space-y-6 flex flex-col justify-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-foreground">About Me</h2>
              <div className="h-1 w-12 bg-accent" />
            </div>

            <p className="text-foreground/70 leading-relaxed">
              I am a passionate urban designer and planner committed to creating vibrant, sustainable communities. With
              a Master&apos;s degree focused on urban design, I have developed expertise in integrating environmental
              sustainability, social equity, and economic vitality into urban spaces.
            </p>

            <p className="text-foreground/70 leading-relaxed">
              My work spans from conceptual planning to detailed design implementation, with a strong emphasis on
              community engagement and participatory design processes. I believe great cities are built by listening to
              the people who live in them.
            </p>

            <div className="space-y-3 pt-4">
              <p className="font-semibold text-foreground">Areas of Expertise:</p>
              <div className="grid grid-cols-2 gap-3">
                {expertise.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-foreground/70">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
