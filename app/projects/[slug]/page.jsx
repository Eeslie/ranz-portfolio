import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteColumn from '@/components/layout/SiteColumn'
import ProjectImageClicker from '@/components/Works/ProjectImageClicker'
import { getAllProjects, getProjectBySlug } from '@/data/projects'

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) {
    return { title: 'Project | Ranz' }
  }

  return {
    title: `${project.title} | Ranz`,
    description: project.overview,
  }
}

function ProjectSections({ sections }) {
  return (
    <div className="space-y-0">
      {sections.map((section, index) => (
        <section
          key={section.id}
          className={`border-b border-stone-200 ${
            index % 2 === 0 ? 'bg-[#f7f7f5]' : 'bg-white'
          }`}
        >
          <div className="site-padding py-10 md:py-16">
            <div className="mx-auto max-w-4xl">
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-stone-400 sm:text-[13px]">
                {section.eyebrow ||
                  (index === 0 ? 'Customer experience' : 'Admin operations')}
              </p>
              <h2 className="mt-3 text-balance font-serif text-[clamp(1.5rem,3.5cqw,2.5rem)] tracking-[0.02em] text-stone-900">
                {section.title}
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed tracking-[0.02em] text-stone-500 md:text-[1.08rem]">
                {section.summary}
              </p>
              <p className="mt-5 text-[0.98rem] leading-[1.7] tracking-[0.02em] text-stone-600 md:text-[1.08rem]">
                {section.description}
              </p>
              {section.points?.length ? (
                <ul className="mt-6 space-y-2.5">
                  {section.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[0.98rem] leading-relaxed tracking-[0.02em] text-stone-600"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-900"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="mt-10 md:mt-12">
              <ProjectImageClicker images={section.images} />
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const related = getAllProjects().filter((item) => item.slug !== project.slug).slice(0, 3)
  const hasSections = Boolean(project.sections?.length)

  return (
    <div className="site-shell text-stone-900">
      <SiteColumn className="min-h-screen bg-white">
        <header className="sticky top-0 z-[1000] border-b border-[#e5e5e3] bg-white/95 backdrop-blur-md">
          <div className="grid h-[var(--header-h)] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-[var(--site-inset)] sm:gap-3">
            <Link
              href="/#works"
              className="shrink-0 text-sm font-medium tracking-[0.03em] text-stone-500 transition hover:text-stone-900"
            >
              <span className="sm:hidden">← Works</span>
              <span className="hidden sm:inline">← Back to works</span>
            </Link>
            <Link
              href="/"
              className="min-w-0 justify-self-center truncate px-1 text-center font-semibold tracking-[0.03em] text-stone-900"
            >
              <span className="md:hidden">Ranz</span>
              <span className="hidden md:inline">Ranz Gerard Silvestre</span>
            </Link>
            <span className="w-14 sm:w-[7.5rem]" aria-hidden="true" />
          </div>
        </header>

        <main>
          <section className="border-b border-stone-200">
            <div className="site-padding py-7 md:py-10">
              <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-stone-400 sm:text-[13px]">
                {project.category}
              </p>
              <h1 className="mt-3 max-w-4xl text-balance font-serif text-[clamp(1.75rem,4.5cqw,3.25rem)] leading-[1.15] tracking-[0.02em] text-stone-950">
                {project.title}
              </h1>
              <p className="mt-4 max-w-3xl text-[1rem] leading-relaxed tracking-[0.02em] text-stone-500 md:text-[1.12rem]">
                {project.overview}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-stone-200 bg-[#f7f7f5] px-3 py-1.5 text-xs font-medium text-stone-700 md:text-sm"
                  >
                    {tag}
                  </span>
                ))}
                {project.role ? (
                  <span className="rounded-full border border-stone-900/10 bg-stone-900 px-3 py-1.5 text-xs font-medium text-white md:text-sm">
                    {project.role}
                  </span>
                ) : null}
              </div>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-stone-900/10 bg-stone-900 px-5 py-2.5 text-[14px] font-medium tracking-[0.04em] text-white transition hover:bg-stone-800"
                >
                  Visit website
                  <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>

            {!hasSections ? (
              <div className="site-padding pb-10 md:pb-14">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.75rem] bg-stone-200 ring-1 ring-stone-900/5 md:aspect-[2/1]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="100vw"
                  />
                </div>
              </div>
            ) : null}
          </section>

          {hasSections ? (
            <ProjectSections sections={project.sections} />
          ) : (
            <section className="border-b border-stone-200 bg-[#f7f7f5]">
              <div className="site-padding grid gap-10 py-12 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:py-16">
                <div>
                  <h2 className="font-serif text-2xl tracking-[0.02em] text-stone-900 md:text-3xl">
                    Project overview
                  </h2>
                </div>
                <div>
                  <p className="text-[1.05rem] leading-[1.7] tracking-[0.02em] text-stone-600 md:text-[1.1rem]">
                    {project.overview}
                  </p>
                  {project.highlights?.length ? (
                    <ul className="mt-8 space-y-3">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-[0.98rem] leading-relaxed tracking-[0.02em] text-stone-600 md:text-[1.02rem]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-900"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </section>
          )}

          {related.length ? (
            <section className="bg-white">
              <div className="site-padding py-12 md:py-16">
                <h2 className="font-serif text-2xl tracking-[0.02em] text-stone-900 md:text-3xl">
                  More projects
                </h2>
                <div className="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/projects/${item.slug}`}
                      className="group overflow-hidden rounded-[1.5rem] ring-1 ring-stone-900/5 transition hover:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.2)]"
                    >
                      <div className="relative aspect-[16/10] bg-stone-200">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                      <div className="border-t border-stone-100 px-4 py-4">
                        <p className="text-sm font-medium tracking-[0.02em] text-stone-900">
                          {item.title}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          ) : null}
        </main>
      </SiteColumn>
    </div>
  )
}
