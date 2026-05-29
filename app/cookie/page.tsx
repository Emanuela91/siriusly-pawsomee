export const metadata = {
  title: "Cookie Policy - SiriuslyPawsomee",
  description: "Informativa sui cookie",
};

export default function CookiePage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Cookie Policy</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-600 mb-6">
            Questo sito utilizza cookie per migliorare l'esperienza di navigazione e fornire funzionalità
            essenziali.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cosa sono i Cookie</h2>
          <p className="text-lg text-gray-600 mb-6">
            I cookie sono piccoli file di testo che vengono salvati sul tuo dispositivo quando visiti un sito web.
            Vengono utilizzati per ricordare le tue preferenze e migliorare la tua esperienza di navigazione.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Tipi di Cookie Utilizzati</h2>
          <div className="space-y-4 mb-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Cookie Essenziali</h3>
              <p className="text-gray-600">
                Questi cookie sono necessari per il funzionamento del sito e non possono essere disattivati.
                Includono cookie per la gestione del carrello e delle sessioni.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Cookie Analitici</h3>
              <p className="text-gray-600">
                Utilizziamo cookie analitici per comprendere come i visitatori interagiscono con il nostro sito,
                aiutandoci a migliorare l'esperienza utente.
              </p>
            </div>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Gestione dei Cookie</h2>
          <p className="text-lg text-gray-600 mb-6">
            Puoi gestire le preferenze dei cookie attraverso le impostazioni del tuo browser. Tuttavia,
            disabilitare alcuni cookie potrebbe limitare la funzionalità del sito.
          </p>
          <p className="text-lg text-gray-600">
            Per maggiori informazioni, contattaci all'indirizzo{" "}
            <a href="mailto:siriuslypawsomee@gmail.com" className="text-blue-600 hover:text-blue-800">
              siriuslypawsomee@gmail.com
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}

