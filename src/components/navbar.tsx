'use client';
import {useState} from "react";
import Image from "next/image"; 

function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  return (
    <nav className="fixed top-0 left-16 right-0 z-40 h-14 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-full max-w-full items-center justify-between px-7 py-0">
        <div className="flex items-center gap-2 shrink-0">
          <Image 
          src="/icon/logo.png" 
          alt="Tradehub" 
          width={20}
          height={20}
          className="block h-8 w-8" />
          <span className="whitespace-nowrap text-base font-semibold text-gray-900">Tradehub</span>
        </div>

        <div className="flex items-center gap-1.5 ml-4 shrink-0  text-xs text-gray-950 whitespace-nowrap">
          <Image 
          src="/icon/location.png" 
          alt="Location"
          width={16} 
          height={16}
          className="w-4 h-4" />
          <span className="">Deliver to Nigeria</span>
        </div>

        <div className="flex flex-1 items-center rounded-4xl bg-gray-500 mx-4 overflow-hidden">
          <input
            type="text"
            placeholder="Search"
            className="flex-1 border-none bg-transparent px-3 py-2 text-sm outline-none text-gray-900 placeholder-gray-600"
            aria-label="Search products"
          />
          <button className="border-none bg-transparent px-3 py-2 cursor-pointer text-sm text-gray-600 hover:text-gray-900" aria-label="Submit search">
            <Image 
            src="/icon/search.png" 
            alt="Search"
            width={20} 
            height={20}
            className="w-3 h-3" />
          </button>
        </div>

        <button
          className="shrink-0 border-none bg-transparent cursor-pointer text-lg px-2 py-1"
          onClick={() => setIsDarkMode(!isDarkMode)}
          aria-label="Toggle dark mode"
        >
          <Image 
          src={isDarkMode ? "/icon/brightness.png" : "/icon/brightness.png"} 
          alt="Theme toggle" 
          width={20} 
          height={20}
          className="w-5 h-5" />
        </button>
      </div>
    </nav>
  )
}

export default Navbar


