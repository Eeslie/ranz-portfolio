'use client'

import Header from '@/components/Header/Header'
import Hero from '@/components/Hero/Hero'
import Works from '@/components/Works/Works'
import Services from '@/components/Services/Services'
import About from '@/components/About/About'
import TechStack from '@/components/TechStack/TechStack'
import Contact from '@/components/Contact/Contact'
import StoryHero from '@/components/Story/StoryHero'
import SiteColumn from '@/components/layout/SiteColumn'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { MessageRequestProvider } from '@/components/Contact/MessageRequestContext'
import MessageRequestModal from '@/components/Contact/MessageRequestModal'
import { ViewModeProvider, useViewMode } from '@/components/theme/ViewModeContext'

function HomeContent() {
  const { isDark } = useViewMode()

  return (
    <div className={`site-shell ${isDark ? 'site-shell-dark text-white' : 'text-stone-900'}`}>
      <SiteColumn className={`min-h-screen ${isDark ? 'site-column-dark' : ''}`}>
        <Header />
        <main>
          {isDark ? (
            <>
              <StoryHero />
              <ScrollReveal>
                <About />
              </ScrollReveal>
              <ScrollReveal>
                <Contact />
              </ScrollReveal>
            </>
          ) : (
            <>
              <Hero />
              <ScrollReveal>
                <Works />
              </ScrollReveal>
              <ScrollReveal>
                <Services />
              </ScrollReveal>
              <ScrollReveal>
                <About />
              </ScrollReveal>
              <ScrollReveal>
                <TechStack />
              </ScrollReveal>
              <ScrollReveal>
                <Contact />
              </ScrollReveal>
            </>
          )}
        </main>
      </SiteColumn>
    </div>
  )
}

export default function Home() {
  return (
    <ViewModeProvider>
      <MessageRequestProvider>
        <HomeContent />
        <MessageRequestModal />
      </MessageRequestProvider>
    </ViewModeProvider>
  )
}
