import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | HydroCalc',
  description: 'Privacy policy for HydroCalc water intake calculator.',
}

export default function PrivacyPage() {
  return (
    <>
      <div style={{ maxWidth: '720px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Last updated: February 2026</p>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem', marginTop: '2rem' }}>Information We Collect</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          HydroCalc does not collect, store, or transmit any personal information. All calculations are performed in your browser. We do not have user accounts, login systems, or databases storing your data. The weight and activity information you enter into the calculator never leaves your device.
        </p>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem', marginTop: '2rem' }}>Cookies and Advertising</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          We use Google AdSense to display advertisements. Google AdSense uses cookies to serve ads based on your prior visits to this site and other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your browsing history. You may opt out of personalized advertising by visiting Google's Ad Settings at ads.google.com/settings.
        </p>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem', marginTop: '2rem' }}>Analytics</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          We use Vercel Analytics to understand aggregate traffic patterns. This collects anonymous data such as page views and country of origin. No personally identifiable information is collected through analytics.
        </p>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem', marginTop: '2rem' }}>Third-Party Links</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Our site contains links to external websites. We are not responsible for the privacy practices or content of those sites.
        </p>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem', marginTop: '2rem' }}>Changes to This Policy</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          We reserve the right to update this privacy policy at any time. Changes will be posted on this page with an updated revision date.
        </p>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem', marginTop: '2rem' }}>Contact</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          For questions about this privacy policy, contact us at privacy@hydrocalc.com.
        </p>
      </div>
    </>
  )
}
