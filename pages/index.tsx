import Header from '../components/Header'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <section id="support" className="bg-white">
          <div className="container py-16">
            <h2 className="text-2xl font-bold text-deepblue">Támogatások és lehetőségek</h2>
            <p className="mt-2 text-gray-600 max-w-2xl">Segítünk eligazodni a pályázatok és finanszírozási források között, hogy a lehető legjobban tudd kamatoztatni üzleti és szakmai céljaidat.</p>
          </div>
        </section>

        <section id="career" className="bg-gray-50">
          <div className="container py-16">
            <h2 className="text-2xl font-bold text-deepblue">Karrier tanácsadás</h2>
            <p className="mt-2 text-gray-600 max-w-2xl">Személyre szabott karriertervezés, CV- és interjúfelkészítés, valamint mentorprogramok a sikeres pályamódosításhoz.</p>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="border-t border-gray-100">
        <div className="container py-8 text-sm text-gray-500 flex justify-between items-center">
          <div>© {new Date().getFullYear()} NRCVA</div>
          <div>Fejlesztés: NRCVA — letisztult, professzionális design</div>
        </div>
      </footer>
    </>
  )
}
