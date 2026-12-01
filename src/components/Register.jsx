import { useState } from 'react'
import { courses } from '../data/courses'

const field = 'mb-4 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200'

export default function Register({ selectedCourse, setSelectedCourse }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: send { ...form, course: selectedCourse } to your backend / Formspree / EmailJS
    setSent(true)
  }

  return (
    <section id="register" className="bg-blue-50 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-blue-950">Ready to start learning?</h2>
          <p className="mt-3 text-slate-600">
            Register for a course or send us a question. Our team will get back to you shortly.
          </p>
          <p className="mt-4 text-slate-600">
            📧 hello@skillupacademy.example<br />
            📞 +00 000 000 0000
          </p>
        </div>

        <div className="rounded-3xl border border-blue-100 bg-white p-7 shadow-lg shadow-blue-100">
          {sent ? (
            <div className="py-6 text-center">
              <p className="mb-1 text-2xl font-bold text-blue-700">Thank you! 🎉</p>
              <p className="text-slate-600">We received your request and will contact you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Full name</label>
              <input id="name" name="name" required value={form.name} onChange={update} placeholder="Your name" className={field} />

              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={update} placeholder="you@example.com" className={field} />

              <label htmlFor="course" className="mb-1.5 block text-sm font-semibold">Course</label>
              <select id="course" value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} className={field}>
                <option value="">General inquiry</option>
                {courses.map((c) => <option key={c.id}>{c.title}</option>)}
              </select>

              <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Message (optional)</label>
              <textarea id="message" name="message" rows="3" value={form.message} onChange={update} placeholder="Anything you would like to ask?" className={field} />

              <button type="submit" className="w-full rounded-xl bg-blue-700 py-3 font-semibold text-white hover:bg-blue-800">
                Send registration
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
