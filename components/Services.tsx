const services = [
  {
    title: "Tőkeépítési és karrier stratégia",
    desc: "Részletes pénzügyi tervezés és karrierépítési útvonalak, hosszú távú növekedésre tervezve."
  },
  {
    title: "Támogatások és lehetőségek",
    desc: "Pályázati támogatások, hitel- és finanszírozási lehetőségek feltérképezése."
  },
  {
    title: "Üzleti és karrier tanácsadás",
    desc: "Gyakorlati üzleti tanácsadás, személyes coaching és mentorálás."
  }
]

export default function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="container py-16">
        <h2 className="text-2xl font-bold text-deepblue">Szolgáltatásaink</h2>
        <p className="mt-2 text-gray-600 max-w-2xl">Átfogó szolgáltatások a pénzügyi stabilitás és karrierfejlesztés támogatására.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="p-6 border rounded-xl hover:shadow-lg transition">
              <h3 className="font-semibold text-lg text-deepblue">{s.title}</h3>
              <p className="mt-3 text-gray-600">{s.desc}</p>
              <a className="mt-4 inline-block text-deepblue hover:underline" href="#contact">További információ →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
