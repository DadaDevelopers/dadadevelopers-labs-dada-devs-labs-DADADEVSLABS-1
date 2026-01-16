'use client'; 

import { useRouter } from 'next/navigation';

export default function CreateChama() {
  const router = useRouter();

  const handleCreateClick = () => {
    // Path updated to match: src/app/userdashboard/mychamas/createchama
    router.push('/userdashboard/mychamas/createchama'); 
  };

  return (
    <div className="mt-6 mb-6 px-4">
      <button 
        onClick={handleCreateClick}
        className="flex items-center gap-3 active:opacity-70 transition-opacity"
      >
        <div className="w-16 h-16 flex items-center justify-center">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#92B1F5' }}
          >
            <svg
              className="w-6 h-6 text-gray-800"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
          </div>
        </div>
        <span className="font-normal text-base text-gray-900">Create Chama</span>
      </button>
    </div>
  );
}