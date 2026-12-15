import { useState } from 'react'
import type { Technology } from '../types/technology'

interface Props {
  tech: Technology
  isAdded: boolean
  onAdd: (tech: Technology) => void
}

const badgeStyles: Record<string, string> = {
  Popular: 'bg-sky-50 text-sky-600',
  Versatile: 'bg-emerald-50 text-emerald-600',
  Fast: 'bg-orange-50 text-orange-600',
  'SSR / Edge': 'bg-violet-50 text-violet-600',
  Standard: 'bg-green-50 text-green-600',
  'Top SQL': 'bg-blue-50 text-blue-600',
  Cache: 'bg-red-50 text-red-600',
  Ubiquitous: 'bg-amber-50 text-amber-600',
  Essential: 'bg-blue-50 text-blue-600',
  Robust: 'bg-emerald-50 text-emerald-600',
  Modern: 'bg-cyan-50 text-cyan-600',
  Containers: 'bg-sky-50 text-sky-600',
}

const TechnologyCard = ({ tech, isAdded, onAdd }: Props) => {
  const [iconFailed, setIconFailed] = useState(false)

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        {iconFailed ? (
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-600">
            {tech.name.charAt(0)}
          </span>
        ) : (
          <img
            src={tech.icon}
            alt={`${tech.name} logo`}
            className="h-7 w-7 object-contain"
            loading="lazy"
            onError={() => setIconFailed(true)}
          />
        )}
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            badgeStyles[tech.badge] ?? 'bg-slate-100 text-slate-600'
          }`}
        >
          {tech.badge}
        </span>
      </div>

      <h3 className="mt-3 text-base font-bold text-slate-900">{tech.name}</h3>
      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-500">
        {tech.description}
      </p>

      <div className="mt-4 flex items-center justify-between text-[11px]">
        <span className="rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-600">
          {tech.category}
        </span>
        <span className="text-slate-500">{tech.difficulty}</span>
        <span className="font-semibold text-slate-700">
          <span className="text-amber-400">★</span> {tech.rating.toFixed(1)}
        </span>
      </div>

      <button
        onClick={() => onAdd(tech)}
        disabled={isAdded}
        className={`mt-4 w-full rounded-lg py-2.5 text-xs font-semibold transition ${
          isAdded
            ? 'cursor-not-allowed bg-slate-100 text-slate-400'
            : 'bg-slate-900 text-white hover:bg-slate-800'
        }`}
      >
        {isAdded ? '✓ Added to Stack' : 'Add to Stack'}
      </button>
    </article>
  )
}

export default TechnologyCard