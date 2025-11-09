"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { projects } from "@/components/projects-data"

export default function ProjectDetailPage() {
  const params = useParams()
  const projectId = params.id as string
  const project = projects.find((p) => p.id === projectId)

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <h1 className="text-2xl font-bold text-foreground">Project not found</h1>
          <Link href="/" className="mt-4 text-primary hover:underline">
            Return to home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Image Section */}
      <section className="border-b border-border">
        <div className="relative h-96 w-full overflow-hidden bg-muted md:h-[500px]">
          <img
            src={project.coverImage || "/placeholder.svg"}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Project Header */}
      <section className="border-b border-border py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">{project.category}</p>
            <h1 className="text-4xl font-bold text-foreground sm:text-5xl">{project.title}</h1>
            <p className="text-lg text-foreground/60">{project.description}</p>

            {/* Project Meta Info */}
            <div className="grid grid-cols-2 gap-4 pt-6 sm:grid-cols-4">
              <div>
                <p className="text-xs font-semibold uppercase text-foreground/50">Year</p>
                <p className="mt-1 text-foreground">{project.year}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-foreground/50">Location</p>
                <p className="mt-1 text-foreground">{project.location}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-foreground/50">Scope</p>
                <p className="mt-1 text-foreground">{project.scope}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-foreground/50">Category</p>
                <p className="mt-1 text-foreground">{project.category}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="border-b border-border py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Overview */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Overview</h2>
            <p className="text-foreground/70 leading-relaxed">{project.details}</p>
          </div>

          {/* Challenge, Solution, Outcome */}
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-3 border-l-4 border-accent pl-6">
              <h3 className="font-bold text-foreground">Challenge</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{project.challenge}</p>
            </div>
            <div className="space-y-3 border-l-4 border-primary pl-6">
              <h3 className="font-bold text-foreground">Solution</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{project.solution}</p>
            </div>
            <div className="space-y-3 border-l-4 border-secondary/50 pl-6">
              <h3 className="font-bold text-foreground">Outcome</h3>
              <p className="text-sm text-foreground/70 leading-relaxed">{project.outcome}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Images Gallery */}
      <section className="border-b border-border py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-foreground">Project Imagery</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {project.images.map((image, index) => (
              <div key={index} className="overflow-hidden rounded-lg bg-muted h-64 md:h-80">
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${project.title} - Image ${index + 1}`}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="border-b border-border py-12 sm:py-16 lg:py-20 bg-secondary/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Interested in working together?</h2>
          <p className="text-foreground/60">Let's discuss how I can help bring your urban design vision to life.</p>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Navigation to Other Projects */}
      <section className="border-b border-border py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-foreground">More Projects</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects
              .filter((p) => p.id !== projectId)
              .slice(0, 2)
              .map((relatedProject) => (
                <Link
                  key={relatedProject.id}
                  href={`/projects/${relatedProject.id}`}
                  className="group overflow-hidden rounded-lg bg-muted transition-shadow hover:shadow-lg"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={relatedProject.coverImage || "/placeholder.svg"}
                      alt={relatedProject.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase text-accent">{relatedProject.category}</p>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {relatedProject.title}
                    </h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Back to Projects Link */}
      <section className="py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
          >
            ← Back to all projects
          </Link>
        </div>
      </section>
    </main>
  )
}
