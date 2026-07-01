import type { Metadata } from 'next'
import { Space_Grotesk, Inter } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Gurkamal Dhiman — Software Engineer',
  description:
    'Full-stack software engineer building production-grade web applications. Specializing in React, Next.js, TypeScript, and Python. View my projects and get in touch.',
  keywords: [
    'software engineer',
    'full-stack developer',
    'React',
    'Next.js',
    'TypeScript',
    'Python',
    'FastAPI',
    'PostgreSQL',
  ],
  authors: [{ name: 'Gurkamal Dhiman' }],
  creator: 'Gurkamal Dhiman',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    // TODO: update once custom domain is purchased
    url: 'https://gurkamaldhiman.vercel.app',
    title: 'Gurkamal Dhiman — Software Engineer',
    description:
      'Full-stack software engineer building production-grade web applications.',
    siteName: 'Gurkamal Dhiman Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gurkamal Dhiman — Software Engineer',
    description:
      'Full-stack software engineer building production-grade web applications.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      style={{ scrollBehavior: 'smooth' }}
    >
      <body className="bg-[#050208] text-[#E0E0FF] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
