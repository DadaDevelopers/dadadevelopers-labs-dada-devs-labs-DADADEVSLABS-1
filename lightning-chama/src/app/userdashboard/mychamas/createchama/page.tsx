'use client';

import Image from 'next/image';
import { useState } from 'react';

/**
 * Path: src/app/userdashboard/mychamas/createchama/page.tsx
 * Multi-step form for Chama creation with exact design specifications.
 */
export default function CreateChamaPage() {
  const [step, setStep] = useState(1);
  const [isChecked, setIsChecked] = useState(false);

  // Function to move to the next part of the page
  const handleNext = () => {
    if (isChecked) {
      setStep(2);
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full border-2 border-teal-500 flex items-center justify-center p-1.5">
            <Image src="/chamaicon.svg" alt="Logo" width={30} height={30} />
          </div>
          <h1 className="text-xl font-bold text-gray-900">Chamas</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-[#059669] text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">3</span>
          </button>
          <button className="text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      <main className="flex flex-col items-center py-6 px-4 pb-40">
        <div className="w-[390px] relative min-h-[820px]">
          <h1 className="text-2xl font-bold text-gray-900 mb-1 text-center">Create a Chama</h1>
          <p className="text-gray-500 text-sm mb-8 text-center">Set up your group and start saving together</p>

          {step === 1 ? (
            /* STEP 1: PRELIMINARY DETAILS */
            <div className="flex flex-col items-center">
              <p className="font-bold text-gray-900 text-center text-sm mb-4">Provide details about your Chama.</p>

              <div className="flex flex-col gap-[12px] mb-6">
                {/* Chama Name Card: 390x80 */}
                <div className="w-[390px] h-[80px] border border-gray-200 rounded-xl px-5 py-3 shadow-sm flex flex-col justify-center bg-white opacity-100">
                  <label className="text-sm font-bold text-gray-900 mb-1">Chama Name</label>
                  <input type="text" placeholder="Input your Chama name" className="w-full text-sm outline-none text-gray-600 placeholder-gray-300 bg-transparent" />
                </div>

                {/* Description Card: 390x80 */}
                <div className="w-[390px] h-[80px] border border-gray-200 rounded-xl px-5 py-3 shadow-sm flex flex-col justify-center bg-white opacity-100">
                  <label className="text-sm font-bold text-gray-900 mb-1">Description</label>
                  <input type="text" placeholder="Short description of your Chama" className="w-full text-sm outline-none text-gray-600 placeholder-gray-300 bg-transparent" />
                </div>

                {/* Upload Logo Card: 390x132 */}
                <div className="w-[390px] h-[132px] border border-gray-200 rounded-xl px-5 py-4 shadow-sm flex items-center gap-5 bg-white opacity-100">
                  <div className="w-24 h-24 bg-gray-50 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-200 flex-shrink-0 text-gray-300">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="font-bold text-sm text-gray-900">Upload Logo (Optional)</p>
                    <button type="button" className="w-fit text-xs font-semibold text-gray-500 bg-gray-100 px-4 py-2 rounded-md">Select a logo image</button>
                  </div>
                </div>
              </div>

              {/* Consent Section */}
              <div className="flex items-center gap-3 w-full px-1 mb-10">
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

              {/* Centered Next Button */}
              <button 
                onClick={handleNext} 
                disabled={!isChecked}
                className={`flex items-center justify-center font-bold text-white shadow-md transition-all active:scale-[0.98]
                  ${isChecked ? 'bg-[#059669] cursor-pointer' : 'bg-gray-300 cursor-not-allowed opacity-70'}
                `}
                style={{ 
                    width: '240px',
                    height: '48px',
                    borderRadius: '8px',
                    padding: '12px'
                }}
              >
                Next
              </button>
            </div>
          ) : (
            /* STEP 2: CONTRIBUTION RULES & SAVING GOALS */
            <div className="flex flex-col items-center">
              <div className="flex flex-col gap-[12px] mb-8 w-full">
                {/* Rule Header - Standard Bold (No Italics) */}
                <h2 className="text-center font-bold text-gray-900 text-sm mb-1">Contribution Rules</h2>
                
                <div className="w-[390px] h-[80px] border border-gray-200 rounded-xl px-5 flex flex-col justify-center bg-white shadow-sm">
                  <label className="text-sm font-bold text-gray-900 mb-1">Contribution Amount (KES)</label>
                  <input type="text" placeholder="Enter amount" className="outline-none text-sm text-gray-600 bg-transparent" />
                </div>

                <div className="w-[390px] h-[80px] border border-gray-200 rounded-xl px-5 flex flex-col justify-center bg-white shadow-sm">
                  <label className="text-sm font-bold text-gray-900 mb-1">Contribution Frequency</label>
                  <input type="text" placeholder="monthly, weekly..." className="outline-none text-sm text-gray-600 bg-transparent" />
                </div>

                <div className="w-[390px] h-[80px] border border-gray-200 rounded-xl px-5 flex flex-col justify-center bg-white shadow-sm">
                  <label className="text-sm font-bold text-gray-900 mb-1">Due Date</label>
                  <input type="text" placeholder="Choose due date for contributions" className="outline-none text-sm text-gray-600 bg-transparent" />
                </div>
              </div>

              <div className="flex flex-col gap-[12px] mb-10 w-full">
                {/* Goal Header - Standard Bold (No Italics) */}
                <h2 className="text-center font-bold text-gray-900 text-sm mb-1">Saving Goals</h2>
                
                <div className="w-[390px] h-[80px] border border-gray-200 rounded-xl px-5 flex flex-col justify-center bg-white shadow-sm">
                  <label className="text-sm font-bold text-gray-900 mb-1">Target Amount (KES)</label>
                  <input type="text" placeholder="Enter amount" className="outline-none text-sm text-gray-600 bg-transparent" />
                </div>

                <div className="w-[390px] h-[80px] border border-gray-200 rounded-xl px-5 flex flex-col justify-center bg-white shadow-sm">
                  <label className="text-sm font-bold text-gray-900 mb-1">Purpose of the Chama</label>
                  <input type="text" placeholder="What is the purpose of your Chama?" className="outline-none text-sm text-gray-600 bg-transparent" />
                </div>
              </div>

              {/* Centered Create Button */}
              <button 
                className="bg-[#059669] font-bold text-white shadow-md active:scale-[0.98] flex items-center justify-center"
                style={{ 
                    width: '240px',
                    height: '48px',
                    borderRadius: '8px',
                    padding: '12px'
                }}
              >
                Create Chama
              </button>
              
              <button onClick={() => setStep(1)} className="mt-6 text-sm text-gray-400 font-medium hover:text-gray-600">
                Back to details
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}