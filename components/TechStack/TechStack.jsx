'use client'

export default function TechStack() {
  const stack = [
    'HTML & CSS',
    'JavaScript',
    'React',
    'Next.js',
    'Tailwind CSS',
    'Git',
    'Python',
    'Selenium',
    'Playwright / Cypress',
    'QA Automations',
    'QA Manual Testing',
    'Supabase',
    'MySQL',
    'Cloudinary',
    'Slack',
    'Figma',
  ]

  return (
    <section id="techstack" className="border-b border-stone-200 bg-white py-12 md:py-20">
      <div className="site-padding">
        <h2 className="display-section text-stone-900">Toolkit</h2>
        <ul className="mt-6 flex flex-wrap gap-2 md:mt-8 md:gap-2.5">
          {stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-[13px] font-medium tracking-[0.03em] text-stone-800 md:px-4 md:py-2 md:text-[0.95rem]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
