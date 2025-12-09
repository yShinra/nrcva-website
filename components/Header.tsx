import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-gray-100">
      <div className="container flex items-center justify-between py-6">
        <Link href="/">
          <a className="text-xl font-semibold text-deepblue">NRCVA</a>
        </Link>

        <nav className="hidden md:flex gap-8 items-center">
          <a href="#services" className="text-gray-700 hover:text-deepblue transition">Szolgáltatások</a>
          <a href="#support" className="text-gray-700 hover:text-deepblue transition">Támogatások</a>
          <a href="#contact" className="text-gray-700 hover:text-deepblue transition">Kapcsolat</a>
          <a href="#career" className="px-4 py-2 rounded-md border border-deepblue text-deepblue hover:bg-deepblue hover:text-white transition">Karrier tanácsadás</a>
        </nav>

        <div className="md:hidden">
          <button aria-label="Open menu" className="p-2 rounded-md border">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gray-700"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          </button>
        </div>
      </div>
    </header>
  )
}
