export const metadata = {
  title: "Termini e Condizioni - SiriuslyPawsomee",
  description: "Termini e condizioni di utilizzo",
};

export default function TerminiPage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Termini e Condizioni</h1>
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Accettazione dei Termini</h2>
          <p className="text-lg text-gray-600 mb-6">
            Utilizzando questo sito web, accetti di rispettare e essere vincolato da questi termini e condizioni.
            Se non accetti questi termini, ti preghiamo di non utilizzare il sito.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Ordini e Pagamenti</h2>
          <p className="text-lg text-gray-600 mb-6">
            Tutti gli ordini sono soggetti a disponibilità del prodotto. I prezzi sono espressi in euro e
            includono l'IVA ove applicabile. I pagamenti devono essere effettuati al momento dell'ordine.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Spedizione</h2>
          <p className="text-lg text-gray-600 mb-6">
            I tempi di spedizione indicati sono approssimativi e possono variare. Non siamo responsabili per
            ritardi causati dal corriere o da circostanze al di fuori del nostro controllo.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Diritto di Recesso</h2>
          <p className="text-lg text-gray-600 mb-6">
            Hai il diritto di restituire i prodotti entro 14 giorni dalla data di ricevimento, secondo la
            normativa sul diritto di recesso. I prodotti devono essere restituiti nelle condizioni originali.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Proprietà Intellettuale</h2>
          <p className="text-lg text-gray-600 mb-6">
            Tutti i contenuti del sito, inclusi testi, immagini e loghi, sono di proprietà di SiriuslyPawsomee
            e sono protetti dalle leggi sul copyright.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Limitazione di Responsabilità</h2>
          <p className="text-lg text-gray-600 mb-6">
            SiriuslyPawsomee non sarà responsabile per danni indiretti o consequenziali derivanti dall'uso
            o dall'impossibilità di utilizzare il sito o i prodotti.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Modifiche ai Termini</h2>
          <p className="text-lg text-gray-600 mb-6">
            Ci riserviamo il diritto di modificare questi termini in qualsiasi momento. Le modifiche
            entreranno in vigore immediatamente dopo la pubblicazione sul sito.
          </p>
          <p className="text-lg text-gray-600">
            Per qualsiasi domanda sui termini e condizioni, contattaci all'indirizzo{" "}
            <a href="mailto:siriuslypawsomee@gmail.com" className="text-blue-600 hover:text-blue-800">
              siriuslypawsomee@gmail.com
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}

