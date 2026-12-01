const features = [
  { icon: '🎯', title: 'Practical learning', text: 'Build real projects from the first week instead of only watching theory.' },
  { icon: '🌱', title: 'Beginner friendly', text: 'Clear explanations and a gentle pace, so no previous experience is needed.' },
  { icon: '⏰', title: 'Learn on your schedule', text: 'Study online at your own pace, wherever you are.' },
]
const audience = [
  ['🎓', 'University students'],
  ['🚀', 'Fresh graduates'],
  ['✨', 'Complete beginners'],
  ['🔄', 'Career switchers'],
]

export default function Features() {
  return (
    <section id="why" className="bg-blue-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-blue-950">Why students choose SkillUp</h2>
          <p className="mt-3 text-slate-600">Simple, welcoming, and focused on skills you can actually use.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-blue-100 bg-white p-6">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-2xl">{f.icon}</div>
              <h3 className="mb-1.5 text-lg font-bold text-blue-950">{f.title}</h3>
              <p className="text-[15px] text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 mb-6 text-center text-2xl font-extrabold text-blue-950">Made for you</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {audience.map(([icon, label]) => (
            <div key={label} className="rounded-2xl border border-blue-100 bg-white p-5 text-center font-semibold">
              <div className="mb-1 text-3xl">{icon}</div>
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
