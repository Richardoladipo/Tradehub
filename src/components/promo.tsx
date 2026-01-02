import React from 'react';

export default function Promo() {
  return (
    <div className="flex justify-center pointer-events-none bg-linear-to-br from-[#1a0066] to-[#3d005c]">
      <div className="relative w-full max-w-4xl px-4">
        <div className="absolute left-1/2 transform -translate-x-1/2 -top-6">
          <div className="inline-block bg-orange-500 text-center px-8 md:px-12 py-3 rounded-full shadow-lg pointer-events-auto">
            <span className="text-black font-extrabold text-lg md:text-3xl tracking-wide">
              PROMO!!!!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}