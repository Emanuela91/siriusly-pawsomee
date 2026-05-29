export const metadata = {
  title: "Guida Taglie - SiriuslyPawsomee",
  description: "Come scegliere la taglia giusta per i tuoi accessori",
};

export default function GuidaTagliePage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Guida Taglie</h1>
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Collari per Cani</h2>
          <p className="text-lg text-gray-600 mb-6">
            Per misurare correttamente il collo del tuo cane, usa un metro a nastro flessibile e misura
            intorno al collo, appena sotto le orecchie. Aggiungi 2-3 cm per il comfort.
          </p>
          <div className="overflow-x-auto mb-8">
            <table className="min-w-full border border-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Taglia</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Circonferenza (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-600">XS</td>
                  <td className="px-4 py-3 text-sm text-gray-600">20-25 cm</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-600">S</td>
                  <td className="px-4 py-3 text-sm text-gray-600">25-30 cm</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-600">M</td>
                  <td className="px-4 py-3 text-sm text-gray-600">30-40 cm</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-600">L</td>
                  <td className="px-4 py-3 text-sm text-gray-600">40-50 cm</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-gray-600">XL</td>
                  <td className="px-4 py-3 text-sm text-gray-600">50-60 cm</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Consigli</h2>
          <ul className="list-disc list-inside space-y-2 text-lg text-gray-600">
            <li>Misura sempre il collo del tuo cane prima di ordinare</li>
            <li>Se il tuo cane è tra due taglie, scegli quella più grande</li>
            <li>Il collare deve essere abbastanza stretto da non scivolare sopra le orecchie, ma abbastanza largo da permettere due dita tra il collare e il collo</li>
            <li>Per qualsiasi dubbio, contattaci e ti aiuteremo a scegliere la taglia giusta</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

