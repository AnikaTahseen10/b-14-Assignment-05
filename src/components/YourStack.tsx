import { useState } from 'react'
import type { Technology } from '../types/technology'

interface Props {
  items: Technology[]
  onRemove: (tech: Technology) => void
  onRemoveAll: () => void
}

const StackIcon = ({ tech }: { tech: Technology }) => {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <span className="flex h-6 w-6 items-center justify-center rounded bg-slate-100 text-[10px] font-bold text-slate-600">
      {tech.name.charAt(0)}
    </span>
  ) : (
    <img
      src={tech.icon}
      alt={`${tech.name} logo`}
      className="h-6 w-6 object-contain"
      onError={() => setFailed(true)}
    />
  )
}

const YourStack = ({ items, onRemove, onRemoveAll }: Props) => {
  const count = items.length

  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-24">
      <h3 className="text-sm font-bold text-slate-900">Your Stack</h3>
      {/* Want "Technologies" for count !== 1? Use: count === 1 ? 'Technology' : 'Technologies' */}
      <p className="mt-0.5 text-[11px] text-slate-400">{count} Technology Selected</p>

      {count === 0 ? (
        <div className="mt-4 rounded-lg border border-dashed border-slate-200 px-3 py-6 text-center">
          <p className="text-xs font-medium text-slate-500">Your stack is empty</p>
          <p className="mt-1 text-[11px] text-slate-400">
            Add a technology from the list to start building.
          </p>
        </div>
      ) : (
        <>
          <ul className="mt-4 grid grid-cols-1 gap-2">
            {items.map((tech) => (
              <li
                key={tech.id}
                className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2"
              >
                <StackIcon tech={tech} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-900">{tech.name}</p>
                  <p className="text-[10px] text-slate-400">{tech.category}</p>
                </div>
                <button
                  onClick={() => onRemove(tech)}
                  aria-label={`Remove ${tech.name}`}
                  className="rounded p-1 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={onRemoveAll}
            className="mt-4 w-full rounded-lg border border-red-200 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50"
          >
            Remove All
          </button>
        </>
      )}
    </aside>
  )
}

export default YourStack