import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Daily Water Intake Calculator | How Much Water Should You Drink?',
  description: 'Free water intake calculator. Find out exactly how much water you should drink per day based on your weight, activity level, and climate. Science-backed hydration recommendations.',
  keywords: 'water intake calculator, how much water should I drink, daily water intake, hydration calculator, water calculator by weight, water intake by body weight, how much water per day',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1449862684379914" crossOrigin="anonymous"></script>
      </head>
      <body>
        <nav
          style={{
            borderBottom: '1px solid var(--border)',
            padding: '1rem 2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          <a
            href="/"
            style={{
              fontWeight: 700,
              fontSize: '1.125rem',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <span style={{ color: 'var(--blue)', fontSize: '1.25rem' }}>&#128167;</span>
            HydroCalc
          </a>
          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem' }}>
            <a href="/" style={{ color: 'var(--text-secondary)' }}>Calculator</a>
            <a href="/tips" style={{ color: 'var(--text-secondary)' }}>Hydration Tips</a>
            <a href="/privacy" style={{ color: 'var(--text-secondary)' }}>Privacy</a>
          </div>
        </nav>
        <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
          {children}
        </main>
        <footer
          style={{
            borderTop: '1px solid var(--border)',
            padding: '2rem',
            maxWidth: '900px',
            margin: '4rem auto 0',
            textAlign: 'center',
            fontSize: '0.8125rem',
            color: 'var(--text-muted)',
            lineHeight: 1.8,
          }}
        >
          <p>HydroCalc provides estimates for informational purposes only. Consult a healthcare provider for personalized hydration advice.</p>
          <p style={{ marginTop: '0.5rem' }}>&copy; {new Date().getFullYear()} HydroCalc. All rights reserved.</p>
        </footer>
      </body>
    </html>
  )
}
