'use client';

import { useState } from 'react';
// These imports are correct because the files are in the same directory
import MyChamaList from './MyChamaList';
import OtherChamaList from './OtherChamaList';
import CreateChama from './CreateChama';

export default function TabSwitcher() {
  const [activeTab, setActiveTab] = useState<'my-chamas' | 'discover'>('my-chamas');

  return (
    <div className="pb-20">
      {/* Tab Buttons */}
      <div className="bg-white px-4 py-3">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('my-chamas')}
            className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'my-chamas'
                ? 'bg-[#059669] text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            My Chamas
          </button>
          <button
            onClick={() => setActiveTab('discover')}
            className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-colors ${
              activeTab === 'discover'
                ? 'bg-[#059669] text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            Discover
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-4">
        {activeTab === 'my-chamas' ? (
          <>
            <MyChamaList />
            <CreateChama />
          </>
        ) : (
          <OtherChamaList />
        )}
      </div>
    </div>
  );
}