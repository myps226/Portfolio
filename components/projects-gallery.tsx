"use client"

import Link from "next/link"
import { type Project, projects } from "./projects-data"

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group cursor-pointer overflow-hidden rounded-3xl bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        {/* Cover Image Container */}
        <div className="relative h-72 overflow-hidden bg-muted">
          <img
            src={project.coverImage || "/placeholder.svg"}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        {/* Content */}
        <div className="space-y-3 p-7">
          <div className="inline-flex rounded-full bg-accent/15 px-3 py-1">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">{project.category}</p>
          </div>
          <h3 className="text-xl font-bold text-foreground line-clamp-2 transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          <p className="text-sm text-foreground/60 line-clamp-2 leading-relaxed">{project.description}</p>

          {/* Footer Info */}
          <div className="flex items-center justify-between border-t border-border/40 pt-4 mt-4">
            <span className="text-xs text-foreground/50 font-medium">{project.year}</span>
            <span className="text-xs font-bold text-primary transition-all duration-300 group-hover:translate-x-1">
              View Project →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export function ProjectsGallery() {
  return (
    <section
      id="projects"
      className="border-b border-border/50 py-20 sm:py-28 lg:py-36 bg-gradient-to-b from-background to-secondary/20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center rounded-full bg-accent/15 px-4 py-2">
              <span className="text-sm font-bold text-accent">📁 Portfolio</span>
            </div>
            <h2 className="text-4xl font-bold text-foreground sm:text-5xl">Featured Projects</h2>
            <div className="h-1.5 w-16 bg-gradient-to-r from-accent to-accent/50 rounded-full" />
          </div>
          <p className="max-w-2xl text-foreground/70 leading-relaxed text-lg">
            A selection of urban design and planning projects showcasing my approach to creating sustainable, inclusive,
            and vibrant communities.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
