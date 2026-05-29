export const metadata = {
  title: "FAQ - SiriuslyPawsomee",
  description: "Domande frequenti",
};

export default function FAQPage() {
  const faqs = [
    {
      question: "Come posso misurare la taglia giusta per il mio cane?",
      answer: "Per misurare correttamente il collo del tuo cane, usa un metro a nastro flessibile e misura intorno al collo, appena sotto le orecchie. Aggiungi 2-3 cm per il comfort. Consulta la nostra Guida Taglie per maggiori dettagli.",
    },
    {
      question: "I prodotti sono realizzati a mano?",
      answer: "Sì, tutti i nostri prodotti sono realizzati artigianalmente a mano con cura e attenzione ai dettagli. Ogni pezzo è unico e fatto con passione.",
    },
    {
      question: "Quanto tempo impiega la spedizione?",
      answer: "I tempi di spedizione variano in base alla destinazione. Per l'Italia sono generalmente 3-5 giorni lavorativi. Consulta la pagina Spedizione per maggiori informazioni.",
    },
    {
      question: "Posso personalizzare i prodotti?",
      answer: "Alcuni prodotti possono essere personalizzati. Contattaci per maggiori informazioni sulle opzioni di personalizzazione disponibili.",
    },
    {
      question: "Come posso restituire un prodotto?",
      answer: "Hai diritto di restituire i prodotti entro 14 giorni dalla data di ricevimento. Contattaci all'indirizzo email siriuslypawsomee@gmail.com per avviare la procedura di reso.",
    },
    {
      question: "Quali metodi di pagamento accettate?",
      answer: "Accettiamo pagamenti tramite carte di credito/debito e PayPal. Tutti i pagamenti sono gestiti in modo sicuro da provider esterni certificati.",
    },
    {
      question: "I prodotti sono adatti a cani di tutte le taglie?",
      answer: "Sì, offriamo prodotti in diverse taglie per adattarsi a cani di tutte le dimensioni. Consulta la nostra Guida Taglie per trovare la misura giusta.",
    },
    {
      question: "Quando saranno disponibili i prodotti per cavalli?",
      answer: "La collezione per cavalli (capezze e lunghine) sarà disponibile presto. Resta sintonizzato per gli aggiornamenti!",
    },
  ];

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Domande Frequenti (FAQ)</h1>
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 pb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{faq.question}</h2>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 p-6 bg-gray-50 rounded-lg">
          <p className="text-gray-600">
            Non hai trovato la risposta che cercavi?{" "}
            <a href="/contatti" className="text-blue-600 hover:text-blue-800 font-medium">
              Contattaci
            </a>{" "}
            e saremo felici di aiutarti!
          </p>
        </div>
      </div>
    </div>
  );
}

