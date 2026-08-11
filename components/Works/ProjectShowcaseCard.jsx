'use client'

import Image from 'next/image'
import Link from 'next/link'

function TagPills({ tags }) {
  if (!tags?.length) return null
  return (
    <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2 md:left-6 md:top-6">
      {tags.map((tag, index) => (
        <span
          key={tag}
          className={
            index === 0
              ? 'rounded-full bg-white px-3 py-1.5 text-xs font-medium text-stone-900 shadow-sm md:text-sm'
              : 'rounded-full bg-stone-900/90 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm md:text-sm'
          }
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

function ProjectVisual({ project, variant, imageFocus }) {
  const isFeatured = variant === 'featured'
  // Landscape framing keeps website screenshots sharp (sources are ~16:9 / 2:1)
  const aspect = isFeatured ? 'aspect-[16/10] md:aspect-[2/1]' : 'aspect-[16/10]'

  if (imageFocus === 'left' || imageFocus === 'right') {
    return (
      <div className={`relative w-full overflow-hidden bg-stone-200 ${aspect}`}>
        <div
          className="absolute inset-0 bg-cover bg-no-repeat transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          style={{
            backgroundImage: `url(${project.image})`,
            backgroundPosition: imageFocus === 'right' ? 'right center' : 'left center',
            backgroundSize: '200% 100%',
          }}
          role="img"
          aria-label={project.title || 'Project preview'}
        />
      </div>
    )
  }

  return (
    <div className={`relative w-full overflow-hidden bg-stone-100 ${aspect}`}>
      <Image
        src={project.image}
        alt={project.title || 'Project preview'}
        fill
        quality={95}
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        sizes={
          isFeatured
            ? '(max-width: 768px) 100vw, 1400px'
            : '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 700px'
        }
        priority={isFeatured}
      />
    </div>
  )
}

export default function ProjectShowcaseCard({ project, variant = 'featured', imageFocus = 'center' }) {
  const focus = project.imageFocus || imageFocus
  const isFeatured = variant === 'featured'
  const href = project.href || `/projects/${project.slug || project.id}`

  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)] ring-1 ring-stone-900/5 transition duration-500 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18)] hover:ring-stone-900/10"
      aria-label={`Open ${project.title || 'project'}`}
      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <div className="relative">
        <TagPills tags={project.tags} />
        <ProjectVisual project={project} variant={variant} imageFocus={focus} />
        <div className="pointer-events-none absolute inset-0 bg-stone-900/0 transition-colors duration-500 group-hover:bg-stone-900/[0.08]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/55 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:p-6">
          <span className="font-serif text-base text-white md:text-lg">View project →</span>
        </div>
      </div>

      <div
        className={`border-t border-stone-100 ${
          isFeatured ? 'px-5 py-5 md:px-7 md:py-6' : 'px-4 py-4 md:px-5 md:py-5'
        }`}
      >
        <h3
          className={`font-medium tracking-[0.02em] text-stone-900 ${
            isFeatured ? 'font-serif text-xl md:text-2xl' : 'text-base md:text-lg'
          }`}
        >
          {project.title}
        </h3>
        {project.overview ? (
          <p
            className={`mt-2 leading-relaxed tracking-[0.02em] text-stone-500 ${
              isFeatured ? 'max-w-3xl text-[0.98rem] md:text-[1.05rem]' : 'text-sm md:text-[0.95rem]'
            }`}
          >
            {project.overview}
          </p>
        ) : null}
      </div>
    </Link>
  )
}
