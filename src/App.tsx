
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />

      <main>
        <section id="home" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Build Modern Web Apps with <span className="text-pink-600">Dev Stack</span>
          </h1>
          <p className="mt-4 max-w-xl text-slate-600">
            Explore the tools, frameworks and projects that power today's fastest websites.
          </p>
        </section>

        <section id="technologies" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900">Technologies</h2>
          <p className="mt-4 max-w-xl text-slate-600">
            React, TypeScript, Tailwind CSS and Vite make up the core of our modern frontend toolkit.
          </p>
        </section>

        <section id="projects" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900">Projects</h2>
          <p className="mt-4 max-w-xl text-slate-600">
            Browse real-world projects like dashboards, e-commerce stores and portfolio sites.
          </p>
        </section>

        <section id="about" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900">About</h2>
          <p className="mt-4 max-w-xl text-slate-600">
            Dev Stack is a learning hub that helps developers grow through practical, hands-on work.
          </p>
        </section>

        <section id="contact" className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900">Contact</h2>
          <p className="mt-4 max-w-xl text-slate-600">
            Have a question or an idea? Reach out and we'll get back to you within a day.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
