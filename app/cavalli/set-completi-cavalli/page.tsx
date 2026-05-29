export const metadata = {
  title: "Set completi per Cavalli - SiriuslyPawsomee",
  description: "Capezze e lunghine artigianali per cavalli realizzati a mano",
};

export default function GuinzagliPage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Set completi per Cavalli</h1>
        <p className="text-lg text-gray-600 mb-8">
          Guinzagli artigianali robusti e confortevoli per le passeggiate con il tuo amico a quattro zampe.
        </p>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Placeholder per prodotti - da implementare */}
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="aspect-square bg-gray-100 rounded-lg mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Guinzaglio Artigianale</h3>
            <p className="text-gray-600 mb-4">Descrizione prodotto</p>
            <p className="text-lg font-bold text-gray-900">€XX,XX</p>
          </div>
        </div>
      </div>
    </div>
  );
}

