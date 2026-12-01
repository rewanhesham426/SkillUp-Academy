function HeroArt() {
  return (
    <svg viewBox="0 0 300 260" fill="none" className="w-4/5" aria-hidden="true">
      <rect x="30" y="30" width="240" height="160" rx="16" fill="#fff" />
      <rect x="30" y="30" width="240" height="26" rx="16" fill="#dbeafe" />
      <circle cx="48" cy="43" r="5" fill="#93c5fd" />
      <circle cx="64" cy="43" r="5" fill="#93c5fd" />
      <circle cx="80" cy="43" r="5" fill="#93c5fd" />
      <rect x="50" y="76" width="90" height="10" rx="5" fill="#1d4ed8" />
      <rect x="50" y="98" width="170" height="8" rx="4" fill="#bfdbfe" />
      <rect x="50" y="116" width="140" height="8" rx="4" fill="#bfdbfe" />
      <rect x="50" y="134" width="160" height="8" rx="4" fill="#bfdbfe" />
      <rect x="50" y="156" width="64" height="20" rx="10" fill="#1d4ed8" />
      <circle cx="250" cy="190" r="26" fill="#fff" />
      <path d="M238 190l9 9 16-18" stroke="#1d4ed8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Hero() {
  const stats = [
    ['3', 'Learning tracks'],
    ['6+', 'Beginner courses'],
    ['100%', 'Online and flexible'],
    ['0', 'Experience needed'],
  ]
  return (
    <section id="top" className="bg-gradient-to-b from-blue-50 to-white pt-16 pb-14 md:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-blue-950 md:text-5xl">
            Learn practical skills that build your career
          </h1>
          <p className="mt-5 max-w-lg text-lg text-slate-600">
            Start from zero. SkillUp Academy offers friendly, hands-on courses in Programming,
            Web Development, and Digital Marketing, with no experience needed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#courses" className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800">
              Explore courses
            </a>
            <a href="#register" className="rounded-xl border-2 border-blue-700 px-6 py-3 font-semibold text-blue-700 hover:bg-blue-50">
              Register now
            </a>
          </div>
        </div>
        <div className="mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-3xl bg-gradient-to-br from-blue-700 to-blue-400 md:max-w-none">
          <HeroArt />
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
        {stats.map(([n, label]) => (
          <div key={label} className="rounded-2xl border border-blue-100 bg-white p-5 text-center">
            <div className="text-2xl font-extrabold text-blue-700">{n}</div>
            <div className="text-sm text-slate-500">{label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
