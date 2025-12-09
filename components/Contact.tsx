export default function Contact() {
  return (
    <section id="contact" className="bg-gray-50">
      <div className="container py-16 lg:flex lg:gap-12 lg:items-center">
        <div className="lg:w-1/2">
          <h2 className="text-2xl font-bold text-deepblue">Lépj kapcsolatba velünk</h2>
          <p className="mt-2 text-gray-600">Írj nekünk röviden a céljaidról és visszahívunk.</p>
        </div>

        <form className="mt-8 lg:mt-0 lg:w-1/2 bg-white p-6 border rounded-xl shadow-sm" action="/api/contact" method="post">
          <div className="grid gap-4">
            <label className="block">
              <span className="text-sm text-gray-700">Név</span>
              <input type="text" name="name" required className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-deepblue focus:border-deepblue" />
            </label>

            <label className="block">
              <span className="text-sm text-gray-700">Email</span>
              <input type="email" name="email" required className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-deepblue focus:border-deepblue" />
            </label>

            <label className="block">
              <span className="text-sm text-gray-700">Üzenet</span>
              <textarea name="message" rows={4} required className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-deepblue focus:border-deepblue"></textarea>
            </label>

            <div className="flex justify-end">
              <button type="submit" className="px-5 py-2 bg-deepblue text-white rounded-md hover:opacity-95 transition">Küldés</button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
