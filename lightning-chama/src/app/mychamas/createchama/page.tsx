'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function CreateChamaPage() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Replicating your Main Page Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full border-2 border-teal-500 flex items-center justify-center p-1.5">
            <Image 
              src="/chamaicon.svg" 
              alt="Chamas Icon" 
              width={30} 
              height={30}
            />
          </div>
          <h1 className="text-xl font-bold text-gray-900">Chamas</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-[#059669] text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center">
              3
            </span>
          </div>
          <button className="text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Form Content */}
      <main className="px-6 py-10 flex flex-col items-center max-w-[390px] mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Create a Chama</h1>
        <p className="text-gray-500 text-sm mb-10">Set up your group and start saving together</p>

        <h2 className="w-full text-center font-bold text-gray-900 mb-6 text-sm">
          Provide details about your Chama.
        </h2>

        {/* Card Section */}
        <div className="w-full border border-gray-200 rounded-2xl overflow-hidden mb-8 shadow-sm bg-white">
          {/* Chama Name Input */}
          <div className="p-5 border-b border-gray-100">
            <label className="block text-sm font-bold text-gray-900 mb-2">Chama Name</label>
            <input 
              type="text" 
              placeholder="Input your Chama name" 
              className="w-full text-sm outline-none text-gray-600 placeholder-gray-300"
            />
          </div>

          {/* Description Input */}
          <div className="p-5 border-b border-gray-100">
            <label className="block text-sm font-bold text-gray-900 mb-2">Description</label>
            <input 
              type="text" 
              placeholder="Short description of your Chama" 
              className="w-full text-sm outline-none text-gray-600 placeholder-gray-300"
            />
          </div>

          {/* Upload Logo Area */}
          <div className="p-5 flex items-center gap-5">
            <div className="w-24 h-24 bg-gray-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-200 flex-shrink-0">
              <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-bold text-sm text-gray-900">Upload Logo (Optional)</p>
              <button className="w-fit text-xs font-semibold text-gray-500 bg-gray-100 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors">
                Select a logo image
              </button>
            </div>
          </div>
        </div>

        {/* Checkbox Section */}
        <div className="flex items-center gap-3 mb-12 w-full">
          <input 
            type="checkbox" 
            id="terms"
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
            className="w-5 h-5 accent-[#059669] border-gray-300 rounded cursor-pointer"
          />
          <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer">
            I understood the <span className="text-[#059669] font-bold underline">terms & policy.</span>
          </label>
        </div>

        {/* Final Next Button */}
        <button 
          disabled={!isChecked}
          className={`w-full py-4 rounded-xl font-bold text-white shadow-md transition-all duration-200 active:scale-[0.98]
            ${isChecked ? 'bg-[#059669] opacity-100' : 'bg-gray-300 cursor-not-allowed'}
          `}
        >
          Next
        </button>
      </main>
    </div>
  );
}