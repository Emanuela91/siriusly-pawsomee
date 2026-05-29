import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* SEDE LEGALE */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-4">
              SEDE LEGALE
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>via Trento Trieste 78</p>
              <p>20822 - Seveso (MB) - Italia</p>
              <p>
                <a
                  href="mailto:siriuslypawsomee@gmail.com"
                  className="hover:text-gray-900 transition-colors"
                >
                  siriuslypawsomee@gmail.com
                </a>
              </p>
              <p>P. IVA: IT02716cambiare</p>
            </div>
          </div>

          {/* CATEGORIE */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-4">
              CATEGORIE
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-gray-900 mb-1">Cani</p>
                <ul className="space-y-1 ml-2">
                  <li>
                    <Link
                      href="/cani/collari"
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      Collari
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/cani/guinzagli"
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      Guinzagli
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-medium text-gray-900 mb-1">Cavalli</p>
                <ul className="space-y-1 ml-2">
                  <li>
                    <Link
                      href="/cavalli/capezze"
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      Capezze <span className="text-xs text-gray-500">(In arrivo)</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/cavalli/lunghine"
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      Lunghine <span className="text-xs text-gray-500">(In arrivo)</span>
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <Link
                  href="/stampe-3d"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Stampe 3D
                </Link>
              </div>
              <div>
                <Link
                  href="/materiali"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Materiali
                </Link>
              </div>
            </div>
          </div>

          {/* INFORMAZIONI UTILI */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-4">
              INFORMAZIONI UTILI
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link
                  href="/metodi-di-pagamento"
                  className="hover:text-gray-900 transition-colors"
                >
                  Metodi di pagamento
                </Link>
              </li>
              <li>
                <Link
                  href="/spedizione"
                  className="hover:text-gray-900 transition-colors"
                >
                  Modalità di spedizione
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-gray-900 transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/chi-siamo"
                  className="hover:text-gray-900 transition-colors"
                >
                  Chi siamo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Logo e Branding */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col items-center space-y-4">
            <Image
              src="/loghi/LogoNoSfondo.png"
              alt="SiriuslyPawsomee Logo"
              width={160}
              height={70}
              className="h-[70px] w-auto object-contain"
              unoptimized
            />
            <p className="text-sm text-gray-600 font-medium">
              SiriuslyPawsomee - Let you pet shine!
            </p>
            <div className="flex space-x-6 text-xs text-gray-500">
              <Link href="/privacy" className="hover:text-gray-900 transition-colors">
                Privacy
              </Link>
              <Link href="/cookie" className="hover:text-gray-900 transition-colors">
                Cookie
              </Link>
              <Link href="/termini" className="hover:text-gray-900 transition-colors">
                Termini
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

