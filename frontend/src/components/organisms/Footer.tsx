


function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="flex flex-wrap items-center justify-center gap-2 p-4 text-sm text-slate-400 bg-slate-950">
      <p>© {year} Sadra Shirbareh</p>
      <span aria-hidden="true">·</span>
      <a
        href="https://github.com/sadrashirbareh"
        className="hover:text-blue-400"
      >
        GitHub
      </a>
    </footer>
  )
}

export default Footer