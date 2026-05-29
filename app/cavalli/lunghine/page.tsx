export const metadata = {
  title: "Lunghine per Cavalli - SiriuslyPawsomee",
  description: "Lunghine artigianali per cavalli - In arrivo",
};

export default function LunghinePage() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center py-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Lunghine per Cavalli</h1>
          <p className="text-lg text-gray-600 mb-8">
            La nostra collezione di lunghine artigianali per cavalli sarà disponibile presto!
          </p>
          <div className="inline-block rounded-md bg-gray-100 px-6 py-3 text-base font-medium text-gray-700">
            In arrivo
          </div>
        </div>
      </div>
    </div>
  );
}

