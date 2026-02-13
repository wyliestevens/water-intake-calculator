import WaterCalculator from '@/components/WaterCalculator'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Daily Water Intake Calculator | How Much Water Should You Drink Per Day?',
  description: 'Free water intake calculator based on your weight, activity level, and climate. Find out exactly how many ounces, cups, and liters of water you need each day.',
}

export default function HomePage() {
  return (
    <>
      <div className="ad-slot ad-slot-horizontal">Advertisement</div>

      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 700, lineHeight: 1.15, marginBottom: '0.75rem' }}>
          Daily Water Intake Calculator
        </h1>
        <p style={{ fontSize: '1.0625rem', color: 'var(--text-secondary)', maxWidth: '580px', margin: '0 auto' }}>
          Find out exactly how much water you should drink per day based on your body weight, activity level, and climate.
        </p>
      </div>

      <WaterCalculator />

      <div className="ad-slot ad-slot-horizontal">Advertisement</div>

      {/* SEO Content */}
      <section style={{ marginTop: '2rem', maxWidth: '720px' }}>
        <h2 style={{ fontSize: '1.375rem', fontWeight: 600, marginBottom: '1rem' }}>How Much Water Should You Drink Per Day?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          The general recommendation is to drink half your body weight in ounces of water per day. A 160-pound person should aim for about 80 ounces (2.4 liters) as a baseline. This amount increases with exercise, heat, altitude, and certain health conditions.
        </p>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          The National Academies of Sciences, Engineering, and Medicine determined that adequate daily fluid intake is about 125 ounces (3.7 liters) for men and 91 ounces (2.7 liters) for women. This includes fluids from water, other beverages, and food. About 20% of daily fluid intake typically comes from food.
        </p>

        <h2 style={{ fontSize: '1.375rem', fontWeight: 600, marginBottom: '1rem', marginTop: '2rem' }}>Signs of Dehydration</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Thirst is not the earliest sign of dehydration. By the time you feel thirsty, you are already mildly dehydrated. Watch for dark yellow urine, dry mouth, fatigue, headache, dizziness, and decreased urine output. Severe dehydration includes rapid heartbeat, sunken eyes, and confusion.
        </p>

        <h2 style={{ fontSize: '1.375rem', fontWeight: 600, marginBottom: '1rem', marginTop: '2rem' }}>How This Calculator Works</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          This calculator uses the baseline formula of 0.5 ounces of water per pound of body weight. It then adjusts for your activity level (sedentary to very active), climate temperature, and special conditions like pregnancy or breastfeeding. The result is a personalized daily water target in ounces, cups, and liters.
        </p>

        <h2 style={{ fontSize: '1.375rem', fontWeight: 600, marginBottom: '1rem', marginTop: '2rem' }}>Does Coffee Count Toward Water Intake?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          Yes. Coffee, tea, and other caffeinated beverages do contribute to your daily fluid intake. While caffeine has a mild diuretic effect, studies show that the fluid in caffeinated drinks more than offsets any fluid loss. Plain water remains the best choice, but your morning coffee does count.
        </p>

        <h2 style={{ fontSize: '1.375rem', fontWeight: 600, marginBottom: '1rem', marginTop: '2rem' }}>Water Intake During Exercise</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          The American College of Sports Medicine recommends drinking 17 ounces of water about two hours before exercise. During exercise, drink 7-10 ounces every 10-20 minutes. After exercise, drink 16-24 ounces for every pound of body weight lost through sweat. For workouts longer than 60 minutes, consider a sports drink to replace electrolytes.
        </p>
      </section>

      <div className="ad-slot ad-slot-horizontal">Advertisement</div>
    </>
  )
}
