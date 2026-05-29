export const metadata = {
  title: "Privacy Policy - SiriuslyPawsomee",
  description: "Informativa sulla privacy",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-600 mb-6">
            La presente informativa descrive come raccogliamo, utilizziamo e proteggiamo i tuoi dati personali
            in conformità al Regolamento Generale sulla Protezione dei Dati (GDPR).
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Titolare del Trattamento</h2>
          <p className="text-lg text-gray-600 mb-6">
            Il titolare del trattamento dei dati è SiriuslyPawsomee, con sede in via Trento Trieste 78,
            20822 - Seveso (MB) - Italia, P. IVA: IT02716cambiare.
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Dati Raccolti</h2>
          <p className="text-lg text-gray-600 mb-6">
            Raccogliamo i seguenti dati personali quando effettui un ordine o ci contatti:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-gray-600 mb-6">
            <li>Nome e cognome</li>
            <li>Indirizzo email</li>
            <li>Indirizzo di spedizione</li>
            <li>Numero di telefono (opzionale)</li>
            <li>Dati di pagamento (gestiti da provider esterni certificati)</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Finalità del Trattamento</h2>
          <p className="text-lg text-gray-600 mb-6">
            I tuoi dati vengono utilizzati esclusivamente per:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg text-gray-600 mb-6">
            <li>Elaborare e spedire i tuoi ordini</li>
            <li>Comunicare con te riguardo ai tuoi ordini</li>
            <li>Migliorare i nostri servizi</li>
            <li>Rispettare gli obblighi di legge</li>
          </ul>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">I Tuoi Diritti</h2>
          <p className="text-lg text-gray-600 mb-6">
            Hai il diritto di accedere, modificare, cancellare o opporti al trattamento dei tuoi dati personali.
            Per esercitare questi diritti, contattaci all'indirizzo{" "}
            <a href="mailto:siriuslypawsomee@gmail.com" className="text-blue-600 hover:text-blue-800">
              siriuslypawsomee@gmail.com
            </a>.
          </p>
          <p className="text-lg text-gray-600">
            Ultimo aggiornamento: {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}

