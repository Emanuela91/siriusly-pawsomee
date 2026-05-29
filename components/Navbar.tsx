"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isDogsOpen, setIsDogsOpen] = useState(false);
  const [isHorsesOpen, setIsHorsesOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/loghi/LogoNoSfondo.png"
              alt="SiriuslyPawsomee Logo"
              width={160}
              height={70}
              className="h-[70px] w-auto object-contain"
              priority
              unoptimized
            />
            <h3 className="text-lg font-semibold text-gray-900 hidden sm:block">
              Let your pet shine!
            </h3>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
            >
              Home
            </Link>

            {/* Cani Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsDogsOpen(true)}
              onMouseLeave={() => setIsDogsOpen(false)}
            >
              <button className="text-sm font-medium text-gray-700 transition-colors hover:text-gray-900">
                Cani
              </button>
              {isDogsOpen && (
                <div className="absolute left-0 top-full pt-2 w-48">
                  <div className="rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
                    <Link
                      href="/cani/collari"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Collari
                    </Link>
                    <Link
                      href="/cani/guinzagli"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Guinzagli
                    </Link>
                    <Link
                      href="/cani/set-completi-cani"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Set Completi
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Cavalli Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsHorsesOpen(true)}
              onMouseLeave={() => setIsHorsesOpen(false)}
            >
              <button className="text-sm font-medium text-gray-700 transition-colors hover:text-gray-900">
                Cavalli
              </button>
              {isHorsesOpen && (
                <div className="absolute left-0 top-full pt-2 w-48">
                  <div className="rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
                    <Link
                      href="/cavalli/capezze"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Capezze <span className="text-xs text-gray-500">(In arrivo)</span>
                    </Link>
                    <Link
                      href="/cavalli/lunghine"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Lunghine <span className="text-xs text-gray-500">(In arrivo)</span>
                    </Link>
                    <Link
                      href="/cavalli/set-completi-cavalli"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Set Completi
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/stampe-3d"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
            >
              Stampe 3D
            </Link>
            <Link
              href="/materiali"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
            >
              Materiali
            </Link>
            <Link
              href="/chi-siamo"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
            >
              Chi siamo
            </Link>
            <Link
              href="/contatti"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
            >
              Contatti
            </Link>
            <Link
              href="/guida-taglie"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
            >
              Guida taglie
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100"
              aria-label="Menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

