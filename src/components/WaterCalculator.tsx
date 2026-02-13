'use client'

import { useState } from 'react'

type Unit = 'lbs' | 'kg'
type Activity = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
type Climate = 'cool' | 'moderate' | 'hot' | 'very_hot'

const activityLabels: Record<Activity, string> = {
  sedentary: 'Sedentary (little or no exercise)',
  light: 'Light (1-3 days/week)',
  moderate: 'Moderate (3-5 days/week)',
  active: 'Active (6-7 days/week)',
  very_active: 'Very Active (twice/day or physical job)',
}

const activityMultipliers: Record<Activity, number> = {
  sedentary: 1.0,
  light: 1.12,
  moderate: 1.24,
  active: 1.36,
  very_active: 1.5,
}

const climateMultipliers: Record<Climate, number> = {
  cool: 0.95,
  moderate: 1.0,
  hot: 1.15,
  very_hot: 1.3,
}

const climateLabels: Record<Climate, string> = {
  cool: 'Cool (under 60F / 15C)',
  moderate: 'Moderate (60-80F / 15-27C)',
  hot: 'Hot (80-95F / 27-35C)',
  very_hot: 'Very Hot (over 95F / 35C)',
}

export default function WaterCalculator() {
  const [weight, setWeight] = useState<string>('160')
  const [unit, setUnit] = useState<Unit>('lbs')
  const [activity, setActivity] = useState<Activity>('moderate')
  const [climate, setClimate] = useState<Climate>('moderate')
  const [pregnant, setPregnant] = useState(false)
  const [breastfeeding, setBreastfeeding] = useState(false)

  const calculate = () => {
    let weightLbs = parseFloat(weight) || 0
    if (unit === 'kg') weightLbs = weightLbs * 2.20462

    // Base: 0.5 oz per pound of body weight
    let baseOz = weightLbs * 0.5

    // Activity multiplier
    baseOz *= activityMultipliers[activity]

    // Climate multiplier
    baseOz *= climateMultipliers[climate]

    // Pregnancy adds 10 oz
    if (pregnant) baseOz += 10

    // Breastfeeding adds 32 oz
    if (breastfeeding) baseOz += 32

    const totalOz = Math.round(baseOz)
    const totalCups = (totalOz / 8)
    const totalLiters = (totalOz * 0.0295735)
    const totalMl = Math.round(totalOz * 29.5735)
    const glasses8oz = Math.round(totalOz / 8)
    const bottles16oz = (totalOz / 16.9).toFixed(1)

    return { totalOz, totalCups, totalLiters, totalMl, glasses8oz, bottles16oz }
  }

  const results = calculate()

  const inputStyle = {
    width: '100%',
    padding: '0.875rem 1rem',
    background: 'var(--bg-input)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.15s',
  }

  const labelStyle = {
    display: 'block' as const,
    fontSize: '0.8125rem',
    color: 'var(--text-secondary)',
    marginBottom: '0.5rem',
    fontWeight: 500,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '2rem' }}>
      {/* Inputs */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1.5rem' }}>Your Details</h2>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' as const, marginBottom: '1.25rem' }}>
          <div style={{ flex: '1 1 200px' }}>
            <label style={labelStyle}>Body Weight</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={unit === 'lbs' ? '160' : '73'}
                style={{ ...inputStyle, fontFamily: 'var(--font-mono)', fontWeight: 500, fontSize: '1.125rem' }}
              />
              <select value={unit} onChange={(e) => setUnit(e.target.value as Unit)} style={{ ...inputStyle, width: '80px', cursor: 'pointer' }}>
                <option value="lbs">lbs</option>
                <option value="kg">kg</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={labelStyle}>Activity Level</label>
          <select value={activity} onChange={(e) => setActivity(e.target.value as Activity)} style={{ ...inputStyle, cursor: 'pointer' }}>
            {Object.entries(activityLabels).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={labelStyle}>Climate / Temperature</label>
          <select value={climate} onChange={(e) => setClimate(e.target.value as Climate)} style={{ ...inputStyle, cursor: 'pointer' }}>
            {Object.entries(climateLabels).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' as const }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
            <input type="checkbox" checked={pregnant} onChange={(e) => setPregnant(e.target.checked)} style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }} />
            Pregnant
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>
            <input type="checkbox" checked={breastfeeding} onChange={(e) => setBreastfeeding(e.target.checked)} style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }} />
            Breastfeeding
          </label>
        </div>
      </div>

      {/* Results Hero */}
      <div
        style={{
          background: 'var(--blue-bg)',
          border: '1px solid var(--blue-border)',
          borderRadius: '12px',
          padding: '2rem',
          textAlign: 'center' as const,
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div style={{ fontSize: '0.8125rem', color: 'var(--blue)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' as const, marginBottom: '0.5rem' }}>
          Your Recommended Daily Water Intake
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3rem', fontWeight: 700, color: 'var(--accent)', lineHeight: 1.1 }}>
          {results.totalOz} oz
        </div>
        <div style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginTop: '0.75rem' }}>
          {results.totalLiters.toFixed(1)} liters &middot; {results.totalMl} ml
        </div>
      </div>

      {/* Practical Breakdown */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1.5rem' }}>What That Looks Like</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
          {[
            { label: '8 oz glasses', value: results.glasses8oz, icon: '🥛' },
            { label: '16.9 oz bottles', value: results.bottles16oz, icon: '🧴' },
            { label: 'Cups (8 oz)', value: results.totalCups.toFixed(1), icon: '☕' },
            { label: 'Liters', value: results.totalLiters.toFixed(1), icon: '💧' },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                background: 'var(--bg-secondary)',
                borderRadius: '8px',
                padding: '1.25rem',
                textAlign: 'center' as const,
              }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{item.icon}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent)' }}>{item.value}</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Hourly Schedule */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Sample Hydration Schedule</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
          Spread your {results.totalOz} oz throughout the day for optimal hydration:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '0.5rem' }}>
          {[
            { time: '7:00 AM', event: 'Wake up', amount: Math.round(results.totalOz * 0.12) },
            { time: '9:00 AM', event: 'Mid-morning', amount: Math.round(results.totalOz * 0.12) },
            { time: '11:00 AM', event: 'Before lunch', amount: Math.round(results.totalOz * 0.12) },
            { time: '1:00 PM', event: 'After lunch', amount: Math.round(results.totalOz * 0.12) },
            { time: '3:00 PM', event: 'Afternoon', amount: Math.round(results.totalOz * 0.14) },
            { time: '5:00 PM', event: 'Pre-dinner', amount: Math.round(results.totalOz * 0.12) },
            { time: '7:00 PM', event: 'After dinner', amount: Math.round(results.totalOz * 0.14) },
            { time: '9:00 PM', event: 'Before bed', amount: Math.round(results.totalOz * 0.12) },
          ].map((slot, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: '6px',
                background: i % 2 === 0 ? 'var(--bg-secondary)' : 'transparent',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: 'var(--accent)', fontWeight: 600, minWidth: '72px' }}>{slot.time}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>{slot.event}</span>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{slot.amount} oz</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
