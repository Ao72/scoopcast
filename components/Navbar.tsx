"use client";

import Link from 'next/link';
import { Mic2, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl">
              <Mic2 className="h-6 w-6" />
              <span>ScoopCast</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="#episodes" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Episodes
              </Link>
              <Link href="#community" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Community
              </Link>
              <Link href="#hosts" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Hosts
              </Link>
              <button className="bg-primary hover:bg-red-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-secondary">
            <Link href="#episodes" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              Episodes
            </Link>
            <Link href="#community" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              Community
            </Link>
            <Link href="#hosts" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              Hosts
            </Link>
            <button className="w-full text-left bg-primary hover:bg-red-600 text-white px-3 py-2 rounded-md text-base font-medium mt-4">
              Subscribe
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
