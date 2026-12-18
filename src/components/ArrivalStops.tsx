import arrival from '@/data/arrival-guidance.json';
import { Link, type Locale } from '@/i18n/routing';


export default function ArrivalStops({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const copy = arrival[locale];
  const stops = [
    { path: '/guides/old-bazaar', map: 'https://www.google.com/maps/search/?api=1&query=Old+Bazaar+of+Kruja%2C+GQ5V%2BRQ4' },
    { path: '/', map: 'https://maps.app.goo.gl/z3Ak17fXyWwwntcB9' },
    { path: '/guides/skanderbeg-museum', map: 'https://maps.google.com/maps?q=Muzeu+Historik+Kombetar+Gjergj+Kastrioti+Skenderbeg+Kruje+Albania' },
    { path: '/guides/ethnographic-museum', map: 'https://maps.google.com/maps?q=Muzeu+Etnografik+Kruje+Albania' },
  ] as const;
  return <nav data-arrival="orientation" className="rounded-2xl border p-5 sm:p-7 space-y-4" style={{background:'var(--bg-tertiary)',borderColor:'var(--border-color)'}} aria-label={copy.title}>
    <h3 className="font-display text-2xl font-semibold">{copy.title}</h3>
    {!compact && <p>{copy.intro}</p>}
    <ol className="list-decimal pl-5 space-y-3">
      {stops.map((stop,i)=><li key={stop.path}><div className="flex flex-wrap gap-x-4 gap-y-1"><Link className="underline" href={stop.path}>{copy.labels[i]}</Link><a className="underline text-sm" href={stop.map}>Google Maps</a></div></li>)}
    </ol>
  </nav>;
}
