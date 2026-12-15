
import { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechnologyCard from './components/TechnologyCard'
import YourStack from './components/YourStack'
import InfoSections from './components/InfoSections'
import Footer from './components/Footer'
import type { Technology } from './types/technology'

function App() {
  const [technologies, setTechnologies] = useState<Technology[]>([])
  const [stack, setStack] = useState<Technology[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load technologies dynamically from public/technologies.json
  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}technologies.json`, {
          signal: controller.signal,
        })
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        const data: Technology[] = await res.json()
        setTechnologies(data)
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError('Could not load technologies. Please refresh the page.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [])

  const handleAdd = (tech: Technology) => {
    if (stack.some((item) => item.id === tech.id)) {
      toast.warn(`${tech.name} is already in your stack`)
      return
    }
    setStack((prev) => [...prev, tech])
    toast.success(`${tech.name} added to your stack`)
  }

  const handleRemove = (tech: Technology) => {
    setStack((prev) => prev.filter((item) => item.id !== tech.id))
    toast.info(`${tech.name} removed from your stack`)
  }

  const handleRemoveAll = () => {
    if (stack.length === 0) return
    setStack([])
    toast.info('All technologies removed from your stack')
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <section id="technologies">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Explore the <span className="text-brand-gradient">Technologies</span>
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Pick one technology per category to build your ideal stack.
            </p>

            {loading ? (
              <div className="flex flex-col items-center justify-center gap-4 py-24" role="status">
                <div className="spinner" />
                <p className="text-sm text-slate-500">Loading technologies…</p>
              </div>
            ) : error ? (
              <p className="py-24 text-center text-sm text-red-500">{error}</p>
            ) : (
              <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {technologies.map((tech) => (
                    <TechnologyCard
                      key={tech.id}
                      tech={tech}
                      isAdded={stack.some((item) => item.id === tech.id)}
                      onAdd={handleAdd}
                    />
                  ))}
                </div>

                <YourStack items={stack} onRemove={handleRemove} onRemoveAll={handleRemoveAll} />
              </div>
            )}
          </div>
        </section>

        <InfoSections />
      </main>
      <Footer />

      <ToastContainer position="top-right" autoClose={2500} newestOnTop pauseOnHover />
    </>
  )
}

export default App