export const metadata = {
  title: "Stampe 3D - SiriuslyPawsomee",
  description: "Accessori e oggetti personalizzati stampati in 3D",
};

export default function Stampe3DPage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Stampe 3D</h1>
        <p className="text-lg text-gray-600 mb-8">
          Scopri la nostra collezione di accessori e oggetti personalizzati stampati in 3D con materiali di qualità.
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Placeholder per prodotti - da implementare */}
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="aspect-square bg-gray-100 rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Prodotto 3D</h3>
            <p className="text-gray-600 mb-4">Descrizione prodotto</p>
            <p className="text-lg font-bold text-gray-900">€XX,XX</p>
          </div>
        </div>
      </div>
    </div>
  );
}

