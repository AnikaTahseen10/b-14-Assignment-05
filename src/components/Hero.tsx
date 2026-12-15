import bannerStack from '../assets/banner-stack.png'
import { scrollToSection } from '../utils/scroll'

const Hero = () => (
  <section id="home" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Build Your Ideal
          <br />
          <span className="text-brand-gradient">Development Stack</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Explore frontend, backend, database, and tooling options, compare them
          side by side, and put together the stack that fits your next project.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            onClick={() => scrollToSection('technologies')}
            className="btn-gradient rounded-lg px-6 py-3 text-sm font-semibold"
          >
            Explore Technologies
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Learn More
          </button>
        </div>
      </div>

      <div className="flex justify-center lg:justify-end">
        <img
          src={bannerStack}
          alt="Isometric illustration of a layered development stack"
          className="w-full max-w-md object-contain lg:max-w-lg"
        />
      </div>
    </div>
  </section>
)

export default Hero