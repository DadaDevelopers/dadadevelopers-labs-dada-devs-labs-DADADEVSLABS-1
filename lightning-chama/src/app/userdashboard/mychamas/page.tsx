'use client';

import Image from 'next/image';
// UPDATED: Points to the current directory
import TabSwitcher from './TabSwitcher'; 

export default function ChamasPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-full border-2 border-teal-500 flex items-center justify-center p-1.5">
            <Image 
              src="/chamaicon.svg" 
              alt="Chamas Icon" 
              width={36} 
              height={36}
              className="w-full h-full"
            />
          </div>
          <h1 className="text-xl font-bold text-gray-900">Chamas</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {/* Notification Badge updated to #059669 */}
            <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-[#059669] text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
              3
            </span>
          </button>
          <button className="text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Tab Switcher and Content */}
      <TabSwitcher />
    </div>
  );
}