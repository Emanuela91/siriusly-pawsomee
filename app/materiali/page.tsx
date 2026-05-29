export const metadata = {
  title: "Materiali - SiriuslyPawsomee",
  description: "Scopri i materiali utilizzati per i nostri prodotti artigianali",
};

export default function MaterialiPage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Materiali</h1>
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Accessori artigianali per animali</h2>
          <p className="text-lg text-gray-700 mb-4">
            I nostri prodotti sono realizzati principalmente con due tipi di paracord:
          </p>
          <ul className="list-disc ml-6 text-lg text-gray-700 mb-2">
            <li><strong>Paracord 550</strong>: Questo cordino in nylon è famoso per la sua resistenza (fino a circa 250 kg) e per la sua versatilità, essendo stato originariamente sviluppato per uso militare nei paracadute americani. È noto per la trama a 7 fili interni, è leggero, morbido ma anche molto robusto, resistente all’acqua e durevole nel tempo. Perfetto per intrecci artigianali e per creare accessori forti ma comodi per il tuo animale.</li>
            <li><strong>Paracord 425</strong>: Più sottile rispetto al 550, mantiene però le stesse qualità di resistenza e affidabilità. Ideale per dettagli, decorazioni e per accessori di dimensioni più ridotte.</li>
            <li><strong>Biothane</strong>: Un materiale innovativo composto da una base in PU o TPU che ricopre un nucleo in nylon. È resistente all’acqua, agli odori e alle macchie. Il Biothane offre la flessibilità e la morbidezza del cuoio, ma con una manutenzione molto più semplice: non assorbe lo sporco, non si deforma e si pulisce facilmente. Perfetto per realizzare guinzagli, collari e altri accessori durevoli, colorati e cruelty-free.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Materiali per Stampe 3D</h2>
          <p className="text-lg text-gray-700">
            Per le nostre creazioni stampate in 3D utilizziamo principalmente <strong>PLA</strong> (acido polilattico):
          </p>
          <ul className="list-disc ml-6 text-lg text-gray-700 mt-2">
            <li><strong>PLA</strong>: È una bioplastica biodegradabile e compostabile, derivata da fonti rinnovabili come l’amido di mais o la canna da zucchero. Il PLA è sicuro per uso domestico, facile da stampare e offre una buona resistenza meccanica e stabilità dimensionale. È ideale per oggetti personalizzati, leggeri e con finitura estetica eccellente. Come tutte le bioplastiche, è sensibile ad alte temperature e non va esposto a fonti di calore prolungate.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

