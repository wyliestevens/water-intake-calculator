import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hydration Tips | How to Drink More Water Daily | HydroCalc',
  description: '15 science-backed tips to drink more water every day. Build better hydration habits with practical strategies that work.',
  keywords: 'hydration tips, how to drink more water, water drinking habits, stay hydrated, hydration hacks, water intake tips',
}

export default function TipsPage() {
  const tips = [
    {
      title: 'Start Your Day With Water',
      text: 'Drink 16 ounces of water first thing in the morning, before coffee or food. Your body loses water through breathing while you sleep. Rehydrating immediately helps kickstart your metabolism and wakes you up faster than caffeine.',
    },
    {
      title: 'Keep a Water Bottle Visible',
      text: 'Put a filled water bottle on your desk, counter, or wherever you spend the most time. Visibility is the strongest trigger for drinking water. Out of sight means out of mind.',
    },
    {
      title: 'Set Timed Reminders',
      text: 'Set a phone alarm every 2 hours as a reminder to drink 8-12 ounces. After 2-3 weeks, the habit becomes automatic and you will not need the reminders.',
    },
    {
      title: 'Drink Before Every Meal',
      text: 'Make it a rule to drink 16 ounces of water before each meal. This alone accounts for 48 ounces per day and research shows it helps with portion control.',
    },
    {
      title: 'Track Your Urine Color',
      text: 'Pale yellow means well-hydrated. Dark yellow means you need more water. Clear means you are overhydrated. This is the simplest real-time feedback loop for hydration.',
    },
    {
      title: 'Flavor Your Water Naturally',
      text: 'Add sliced cucumber, lemon, lime, mint, or berries to your water. This adds zero calories and makes plain water more appealing if you struggle with the taste.',
    },
    {
      title: 'Eat Water-Rich Foods',
      text: 'Watermelon (92% water), cucumber (96%), strawberries (91%), lettuce (96%), and oranges (87%) all contribute to your daily fluid intake. About 20% of water intake comes from food.',
    },
    {
      title: 'Match Coffee With Water',
      text: 'For every cup of coffee you drink, follow it with an equal amount of water. This offsets the mild diuretic effect and keeps your intake consistent.',
    },
    {
      title: 'Use a Marked Water Bottle',
      text: 'Bottles with time markings (8 AM, 10 AM, 12 PM, etc.) give you a visual target throughout the day. When you fall behind, you know exactly how much to catch up.',
    },
    {
      title: 'Drink Cold Water for Energy',
      text: 'Your body uses energy to warm cold water to body temperature, providing a slight metabolic boost. Cold water is also absorbed faster than room temperature water during exercise.',
    },
    {
      title: 'Replace Sugary Drinks',
      text: 'Every soda, juice, or energy drink you replace with water improves your hydration and cuts calories. A single can of soda swapped for water saves over 35,000 calories per year.',
    },
    {
      title: 'Drink When You Feel Hungry',
      text: 'Thirst signals and hunger signals overlap in the brain. Next time you feel hungry between meals, drink 12 ounces of water and wait 10 minutes. Often the hunger disappears.',
    },
  ]

  return (
    <>
      <div className="ad-slot ad-slot-horizontal">Advertisement</div>

      <div style={{ marginBottom: '2rem' }}>
        <a href="/" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>&larr; Back to Calculator</a>
      </div>

      <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '0.75rem' }}>
        12 Tips to Drink More Water Every Day
      </h1>
      <p style={{ fontSize: '1.0625rem', color: 'var(--text-secondary)', maxWidth: '640px', marginBottom: '2rem' }}>
        Practical, science-backed strategies to build better hydration habits.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {tips.map((tip, i) => (
          <div
            key={i}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '1.5rem',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div
                style={{
                  minWidth: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'var(--blue-bg)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                }}
              >
                {i + 1}
              </div>
              <div>
                <h2 style={{ fontSize: '1.0625rem', fontWeight: 600, marginBottom: '0.5rem' }}>{tip.title}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>{tip.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="ad-slot ad-slot-horizontal">Advertisement</div>
    </>
  )
}
