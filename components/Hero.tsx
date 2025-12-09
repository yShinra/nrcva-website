export default function Hero() {
  return (
    <section className="bg-white">
      <div className="container grid gap-10 lg:grid-cols-2 items-center py-20">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-deepblue leading-tight">
            NRCVA: Pénzügyi és karrier stabilitás professzionálisan
          </h1>
          <p className="mt-6 text-gray-600 max-w-xl">
            Segítünk tőkeépítésben, forrásteremtésben és pályamódosításban — teljes körű üzleti és karrier tanácsadással és személyre szabott stratégiákkal.
          </p>

          <div className="mt-8 flex gap-4">
            <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 bg-deepblue text-white rounded-md shadow hover:translate-y-[-2px] transition">
              Lépj kapcsolatba velünk
            </a>
            <a href="#services" className="inline-flex items-center justify-center px-6 py-3 border border-gray-200 rounded-md text-deepblue hover:bg-gray-50 transition">
              Szolgáltatások megtekintése
            </a>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="w-full max-w-md bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-xl p-8 shadow-md animate-float">
            <div className="text-sm text-gray-500 mb-4">NRCVA megoldás</div>
            <div className="text-lg font-semibold text-deepblue">Tőkeépítés • Támogatások • Karrier</div>
            <p className="mt-3 text-gray-600">Személyre szabott stratégiák és gyakorlati lépések a pénzügyi stabilitásért és karrierfejlődésért.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
