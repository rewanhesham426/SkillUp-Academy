import { useState } from 'react'
import { categories, courses } from '../data/courses'

export default function Courses({ onRegister }) {
  const [active, setActive] = useState('All')
  const visible = courses.filter((c) => active === 'All' || c.category === active)

  return (
    <section id="courses" className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-blue-950">Explore our courses</h2>
          <p className="mt-3 text-slate-600">Pick a track, see what you will learn, and register in a minute.</p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                active === cat
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => (
            <article key={c.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-lg hover:shadow-blue-100">
              <div className="grid h-36 place-items-center bg-gradient-to-br from-blue-700 to-blue-400 text-5xl" aria-hidden="true">
                {c.emoji}
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <span className="text-sm font-semibold text-blue-700">{c.category}</span>
                <h3 className="text-lg font-bold text-blue-950">{c.title}</h3>
                <p className="flex-1 text-[15px] text-slate-600">{c.description}</p>
                <p className="text-sm text-slate-500">{c.duration} · {c.level}</p>
                <a
                  href="#register"
                  onClick={() => onRegister(c.title)}
                  className="mt-2 rounded-xl bg-blue-700 py-2.5 text-center font-semibold text-white hover:bg-blue-800"
                >
                  Register for this course
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
