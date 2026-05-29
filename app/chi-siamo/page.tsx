export const metadata = {
  title: "Chi Siamo - SiriuslyPawsomee",
  description: "Scopri la storia di SiriuslyPawsomee",
};

export default function ChiSiamoPage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Chi Siamo</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-gray-600 mb-6">
            Benvenuti in SiriuslyPawsomee, il tuo negozio di fiducia per accessori artigianali per animali.
          </p>
          <p className="text-lg text-gray-600 mb-6">
            La nostra passione per gli animali e l'artigianato ci ha portato a creare accessori unici e di qualità,
            realizzati a mano con cura e attenzione ai dettagli. Ogni pezzo è pensato per garantire comfort, sicurezza
            e stile per i tuoi amici a quattro zampe.
          </p>
          <p className="text-lg text-gray-600 mb-6">
            Siamo un'azienda artigianale italiana che crede nella qualità, nella sostenibilità e nel rapporto diretto
            con i nostri clienti. La soddisfazione dei tuoi animali è la nostra priorità.
          </p>
          <p className="text-lg text-gray-600">
            Per qualsiasi domanda o informazione, non esitare a contattarci!
          </p>
        </div>
      </div>
    </div>
  );
}

