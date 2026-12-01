export default function Navbar() {
  const links = [
    { href: '#courses', label: 'Courses' },
    { href: '#why', label: 'Why SkillUp' },
    { href: '#how', label: 'How it works' },
  ]
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5 text-xl font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-700 text-white">S</span>
          SkillUp Academy
        </a>
        <nav className="flex items-center gap-7 text-[15px] text-slate-600">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden hover:text-blue-700 md:block">{l.label}</a>
          ))}
          <a href="#register" className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800">
            Register
          </a>
        </nav>
      </div>
    </header>
  )
}
