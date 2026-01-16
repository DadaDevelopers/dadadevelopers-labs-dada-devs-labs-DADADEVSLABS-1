import Image from 'next/image';

export default function MyChamaList() {
  const myChamas = [
    {
      id: 1,
      name: 'Chama1',
      description: 'Youth savings chama1 pooling money to support their folks and shift from business goals.',
    },
    {
      id: 2,
      name: 'Chama1',
      description: 'Youth savings chama1 pooling money to support their folks and shift from business goals.',
    },
    {
      id: 3,
      name: 'Chama1',
      description: 'Youth savings chama1 pooling money to support their folks and shift from business goals.',
    },
  ];

  return (
    /* space-y-[10px] ensures exactly 10px gap between items */
    <div className="mt-4 space-y-[10px]">
      {myChamas.map((chama) => (
        <div
          key={chama.id}
          /* Strictly border-bottom: 0.5px solid #E5E7EB; No top or side borders */
          className="bg-white px-4 min-h-[72px] border-b-[0.5px] border-[#E5E7EB] border-t-0 border-x-0 flex items-center gap-3"
        >
          {/* Left Icon Section */}
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center p-2">
              <Image 
                src="/chamaone.svg" 
                alt="Chama Icon" 
                width={24} 
                height={24}
                className="w-full h-full"
              />
            </div>
            <span className="text-[10px] font-medium text-gray-700">{chama.name}</span>
          </div>

          {/* Text Content Section - now includes the Title */}
          <div className="flex-1 min-w-0 py-2">
            <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{chama.name}</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {chama.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}