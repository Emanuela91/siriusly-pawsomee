import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Accessori artigianali per i tuoi amici a quattro zampe
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Scopri la nostra collezione di collari, guinzagli e accessori realizzati a mano con passione e cura
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/cani/collari"
              className="rounded-md bg-gray-900 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-gray-800 transition-colors"
            >
              Shop Cani
            </Link>
            <Link
              href="/stampe-3d"
              className="rounded-md bg-white px-6 py-3 text-base font-medium text-gray-900 shadow-sm border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Stampe 3D
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Le nostre categorie
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Cani */}
            <div className="group relative overflow-hidden rounded-lg bg-white shadow-md hover:shadow-xl transition-shadow">
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Cani</h3>
                <p className="text-gray-600 mb-6">
                  Collari e guinzagli artigianali per il tuo amico a quattro zampe
                </p>
                <div className="space-y-2">
                  <Link
                    href="/cani/collari"
                    className="block text-gray-700 hover:text-gray-900 font-medium transition-colors"
                  >
                    → Collari
                  </Link>
                  <Link
                    href="/cani/guinzagli"
                    className="block text-gray-700 hover:text-gray-900 font-medium transition-colors"
                  >
                    → Guinzagli
                  </Link>
                </div>
              </div>
            </div>

            {/* Cavalli */}
            <div className="group relative overflow-hidden rounded-lg bg-white shadow-md hover:shadow-xl transition-shadow">
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Cavalli</h3>
                <p className="text-gray-600 mb-6">
                  Accessori per cavalli in arrivo presto
                </p>
                <div className="space-y-2">
                  <span className="block text-gray-500">
                    → Capezze <span className="text-xs">(In arrivo)</span>
                  </span>
                  <span className="block text-gray-500">
                    → Lunghine <span className="text-xs">(In arrivo)</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Stampe 3D */}
            <div className="group relative overflow-hidden rounded-lg bg-white shadow-md hover:shadow-xl transition-shadow">
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Stampe 3D</h3>
                <p className="text-gray-600 mb-6">
                  Accessori e oggetti personalizzati stampati in 3D
                </p>
                <Link
                  href="/stampe-3d"
                  className="block text-gray-700 hover:text-gray-900 font-medium transition-colors"
                >
                  → Esplora
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Artigianato fatto con passione
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Ogni pezzo è realizzato a mano con cura e attenzione ai dettagli. 
            La qualità e la soddisfazione dei nostri clienti sono la nostra priorità.
          </p>
          <Link
            href="/chi-siamo"
            className="inline-block rounded-md bg-gray-900 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-gray-800 transition-colors"
          >
            Scopri di più su di noi
          </Link>
        </div>
      </section>
    </div>
  );
}
