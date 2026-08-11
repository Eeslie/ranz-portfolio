import './globals.css'
import SmoothScroll from '@/components/layout/SmoothScroll'
import { fontVariables } from '@/app/fonts'

export const metadata = {
  title: 'Ranz | Web Developer & QA',
  description:
    'Portfolio of Ranz — web development, QA testing, QA automations, and vibe coding.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="font-sans antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
