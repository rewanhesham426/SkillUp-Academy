const steps = [
  { title: 'Choose a course', text: 'Browse our tracks and find the one that fits your goals.' },
  { title: 'Register online', text: 'Fill in a short form. It only takes a minute.' },
  { title: 'Start learning', text: 'Join your first lesson and build skills step by step.' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-blue-950">How it works</h2>
          <p className="mt-3 text-slate-600">Getting started takes three easy steps.</p>
        </div>
        <ol className="grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="text-center">
              <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-blue-700 font-bold text-white">{i + 1}</div>
              <h3 className="text-lg font-bold text-blue-950">{s.title}</h3>
              <p className="mt-1.5 text-[15px] text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
