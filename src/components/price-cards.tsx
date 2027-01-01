import { price } from '@/lib/site'

const CARDS = [
  ['Free trial', price.trial, 'free', 'Starts the day you create your gym. No card or payment details needed.', 'bg-ink text-white'],
  ['Monthly', price.month, 'per gym per month', 'After the trial. Every feature, every member and every trainer included.', 'bg-white'],
  ['Yearly', price.year, 'per gym per year', 'The same Calfit, paid once a year. About 2 months free.', 'bg-lav'],
] as const

/** The trial and the two ways to pay. */
export const PriceCards = () => (
  <ul data-land className="grid gap-5 lg:grid-cols-3">{CARDS.map(([name, amount, per, text, tone]) => (
    <li key={name} className={`flex min-h-80 flex-col justify-between gap-10 rounded-[40px] p-8 ${tone}`}>
      <h3 className="text-2xl font-extrabold tracking-tight">{name}</h3>
      <div>
        <p><span className="display block whitespace-nowrap text-[clamp(3.5rem,5.6vw,5rem)]">{amount}</span><span className="mt-2 block text-xl font-bold">{per}</span></p>
        <p className="mt-4 text-lg leading-relaxed">{text}</p>
      </div>
    </li>
  ))}</ul>
)
