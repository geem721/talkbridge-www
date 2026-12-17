import { useState } from 'react'

const APP_URL = 'https://app.talk-bridge.org'

const TIERS = [
  {
    name: 'Starter',
    monthly: '$24.99',
    yearly: '$249.90',
    yearlyPerMonth: '$20.83',
    allowances: [
      '400 translations',
      '25 document pages',
      '250 video call & meeting minutes',
      '15 US & Canada phone minutes',
      'International calls: top-up only',
    ],
  },
  {
    name: 'Professional',
    monthly: '$59.99',
    yearly: '$599.90',
    yearlyPerMonth: '$49.99',
    allowances: [
      '1,000 translations',
      '75 document pages',
      '500 video call & meeting minutes',
      '30 US & Canada phone minutes',
      '5 international phone minutes',
    ],
    highlight: true,
  },
  {
    name: 'Enterprise',
    monthly: '$149.99',
    yearly: '$1,499.90',
    yearlyPerMonth: '$124.99',
    allowances: [
      '2,500 translations',
      '200 document pages',
      '1,500 video call & meeting minutes',
      '60 US & Canada phone minutes',
      '10 international phone minutes',
    ],
  },
]

const INCLUDED = [
  'Voice & text translation',
  'Listen playback',
  'Camera OCR',
  'Document translation',
  'Group chat',
  'Video calls with live captions',
  'Translated phone calls',
  'Business meetings with live captions',
  'Polls & reactions',
  'Whiteboard & templates',
  'Automatic meeting notes',
]

const TOPUPS = [
  { name: 'Translations', amount: '+250 translations', price: '$5.99' },
  { name: 'Documents', amount: '+50 document pages', price: '$3.99' },
  { name: 'Video & Meetings', amount: '+250 minutes', price: '$7.99' },
  { name: 'US & Canada Calls', amount: '+30 minutes', price: '$10.99' },
  { name: 'International Calls', amount: '+15 minutes', price: '$14.99' },
]

export default function Pricing() {
  const [interval, setInterval] = useState('month')
  const yearly = interval === 'year'

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <h2>Pricing</h2>
        <p className="pricing-note">
          Simple monthly allowances, no math required. Allowances reset every month on both monthly and yearly plans. Paid plans open soon.
        </p>

        <div className="pricing-toggle-wrap">
          <div className="billing-toggle" role="group" aria-label="Billing period">
            <button type="button" className={!yearly ? 'active' : ''} aria-pressed={!yearly} onClick={() => setInterval('month')}>
              Monthly
            </button>
            <button type="button" className={yearly ? 'active' : ''} aria-pressed={yearly} onClick={() => setInterval('year')}>
              Yearly<span className="billing-save">2 months free</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {TIERS.map((t) => (
            <div className={`pricing-card ${t.highlight ? 'pricing-highlight' : ''}`} key={t.name}>
              <h3>{t.name}</h3>
              <div className="pricing-price">
                {yearly ? t.yearly : t.monthly}
                <span>{yearly ? '/yr' : '/mo'}</span>
              </div>
              <div className="pricing-sub">
                {yearly
                  ? `Just ${t.yearlyPerMonth}/mo, billed annually`
                  : `or ${t.yearly}/yr billed annually (2 months free)`}
              </div>
              <ul>
                {t.allowances.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <a className="btn btn-primary" href={APP_URL}>Choose {t.name}</a>
            </div>
          ))}
        </div>

        <div className="pricing-includes">
          <h3>Every plan includes</h3>
          <ul>
            {INCLUDED.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <p className="pricing-fineprint">
          Prices in USD. Sales tax is added at checkout where required. Cancel anytime; your plan stays active until the end of the billing period.
        </p>

        <div className="topups">
          <h3 className="topups-title">Need a little more?</h3>
          <p className="pricing-note">
            One-time top-ups, usable on any plan, added to the current month. Unused top-ups expire at the end of the month and are non-refundable.
          </p>
          <div className="topup-grid">
            {TOPUPS.map((pk) => (
              <div className="topup-card" key={pk.name}>
                <div className="topup-name">{pk.name}</div>
                <div className="topup-minutes">{pk.amount}</div>
                <div className="topup-price">{pk.price}</div>
                <a className="btn btn-ghost" href={APP_URL}>Add in App</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
