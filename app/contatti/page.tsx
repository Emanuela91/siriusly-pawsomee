export const metadata = {
  title: "Contatti - SiriuslyPawsomee",
  description: "Contattaci per informazioni o assistenza",
};

export default function ContattiPage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Contatti</h1>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Informazioni</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                <strong className="text-gray-900">Email:</strong><br />
                <a
                  href="mailto:siriuslypawsomee@gmail.com"
                  className="text-blue-600 hover:text-blue-800"
                >
                  siriuslypawsomee@gmail.com
                </a>
              </p>
              <p>
                <strong className="text-gray-900">Indirizzo:</strong><br />
                via Trento Trieste 78<br />
                20822 - Seveso (MB) - Italia
              </p>
              <p>
                <strong className="text-gray-900">P. IVA:</strong><br />
                IT02716cambiare
              </p>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Scrivici</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Messaggio
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-gray-900 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-gray-800 transition-colors"
              >
                Invia Messaggio
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

