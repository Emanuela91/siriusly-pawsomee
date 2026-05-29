export const metadata = {
  title: "Spedizione - SiriuslyPawsomee",
  description: "Informazioni su tempi di spedizione, tracking e resi",
};

export default function SpedizionePage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Modalità di Spedizione</h1>
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Tempi di Spedizione</h2>
          <p className="text-lg text-gray-600 mb-6">
            I tempi di spedizione indicativi sono:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-gray-600 mb-8">
            <li><strong>Italia:</strong> 3-5 giorni lavorativi</li>
            <li><strong>Europa:</strong> 5-10 giorni lavorativi</li>
            <li><strong>Extra UE:</strong> 10-20 giorni lavorativi</li>
          </ul>
          <p className="text-lg text-gray-600 mb-8">
            I tempi indicati sono calcolati a partire dalla conferma dell'ordine e possono variare in base
            alla disponibilità del prodotto e al periodo dell'anno.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Tracking</h2>
          <p className="text-lg text-gray-600 mb-6">
            Una volta spedito il tuo ordine, riceverai una email di conferma con il codice di tracking.
            Potrai seguire l'aggiornamento della spedizione in tempo reale sul sito del corriere.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Resi e Rimborsi</h2>
          <p className="text-lg text-gray-600 mb-6">
            Hai diritto di restituire i prodotti entro 14 giorni dalla data di ricevimento, secondo la
            normativa sul diritto di recesso. I prodotti devono essere restituiti nelle condizioni originali,
            con etichette e imballaggio integri.
          </p>
          <p className="text-lg text-gray-600 mb-6">
            Per avviare una richiesta di reso, contattaci all'indirizzo email{" "}
            <a href="mailto:siriuslypawsomee@gmail.com" className="text-blue-600 hover:text-blue-800">
              siriuslypawsomee@gmail.com
            </a>{" "}
            indicando il numero d'ordine e il motivo del reso.
          </p>
          <p className="text-lg text-gray-600">
            I costi di spedizione per il reso sono a carico del cliente, salvo casi di prodotti difettosi
            o non conformi all'ordine.
          </p>
        </div>
      </div>
    </div>
  );
}

