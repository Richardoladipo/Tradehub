'use client'
import { useState } from 'react'

export default function Upbar() {
  const [activeTab, setActiveTab] = useState('find')

  const tabs = [
    { id: 'find', label: 'FIND' },
    { id: 'swap', label: 'SWAP' },
    { id: 'lend', label: 'LEND' },
    { id: 'auction', label: 'AUCTION' },
  ]

  return (
    <div className="fixed top-14 left-16 right-0 z-40 h-14 border-b border-gray-200 bg-blue-900">
      <div className="flex h-full items-center justify-between px-4 md:px-6">
        <div className="flex items-stretch w-full">
          <div className="flex w-full">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                aria-label={tab.label}
                className={`flex-1 flex items-center justify-center h-full text-sm md:text-base font-semibold text-white transition-all
                  ${
                    activeTab === tab.id
                      ? 'bg-blue-800 border-b-4 border-amber-400'
                      : 'bg-transparent border-b-4 border-transparent hover:bg-blue-800'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <button
          className="ml-4 shrink-0 bg-amber-500 text-black px-4 py-1.5 rounded text-xs md:text-sm font-semibold cursor-pointer hover:bg-amber-600 border-none"
          aria-label="Login"
        >
          LOGIN
        </button>
      </div>
    </div>
  )
}