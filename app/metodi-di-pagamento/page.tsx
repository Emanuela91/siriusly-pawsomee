export const metadata = {
  title: "Metodi di Pagamento - SiriuslyPawsomee",
  description: "Informazioni sui metodi di pagamento accettati",
};

export default function MetodiPagamentoPage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Metodi di Pagamento</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-600 mb-6">
            La sicurezza dei tuoi pagamenti è la nostra priorità. Accettiamo diversi metodi di pagamento
            sicuri e affidabili, gestiti da provider esterni certificati.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Metodi Accettati</h2>
          <div className="space-y-4 mb-8">
            <div className="border-l-4 border-gray-900 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Carte di Credito e Debito</h3>
              <p className="text-gray-600">
                Accettiamo tutte le principali carte di credito e debito (Visa, Mastercard, American Express).
                I pagamenti sono processati in modo sicuro attraverso provider esterni certificati.
              </p>
            </div>
            <div className="border-l-4 border-gray-900 pl-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">PayPal</h3>
              <p className="text-gray-600">
                Puoi pagare anche tramite PayPal, un metodo di pagamento rapido e sicuro che non richiede
                di condividere i dati della tua carta direttamente con noi.
              </p>
            </div>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Sicurezza</h2>
          <p className="text-lg text-gray-600 mb-6">
            Tutti i pagamenti sono gestiti da provider esterni certificati e conformi agli standard di sicurezza
            PCI DSS. Non conserviamo i dati delle tue carte di credito sul nostro server.
          </p>
          <p className="text-lg text-gray-600">
            Per qualsiasi domanda sui metodi di pagamento, non esitare a contattarci.
          </p>
        </div>
      </div>
    </div>
  );
}

