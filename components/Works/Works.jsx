'use client'

import ProjectShowcaseCard from '@/components/Works/ProjectShowcaseCard'
import { qaFeaturedProject, webProjects } from '@/data/projects'

export default function Works() {
  return (
    <section id="works" className="border-b border-stone-200 bg-white pb-16 pt-10 md:pb-24 md:pt-14">
      <div className="site-padding space-y-4 md:space-y-5">
        <ProjectShowcaseCard project={webProjects.featured} variant="featured" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {webProjects.grid.map((project) => (
            <ProjectShowcaseCard key={project.id} project={project} variant="grid" />
          ))}
        </div>

        <div className="pt-10 md:pt-14">
          <h2 className="font-serif text-[clamp(1.75rem,3.5cqw,2.5rem)] tracking-[0.02em] text-stone-900">
            QA Projects
          </h2>
          <p className="mt-2 max-w-2xl text-[0.98rem] leading-relaxed tracking-[0.02em] text-stone-500 md:text-[1.05rem]">
            40–50 tickets a day, Figma-to-website UI/UX validation, feature testing, and Python
            Selenium automation for ChainPort &amp; Varley.
          </p>
        </div>

        <ProjectShowcaseCard project={qaFeaturedProject} variant="featured" />
      </div>
    </section>
  )
}
