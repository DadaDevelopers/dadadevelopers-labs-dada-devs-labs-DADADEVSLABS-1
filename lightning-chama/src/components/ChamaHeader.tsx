'use client'

import { ChevronLeft, Bell, Settings } from 'lucide-react';

interface ChamaHeaderProps {
  userName: string;
  userAvatar: string;
  onBackClick?: () => void;
  onNotificationClick?: () => void;
  onSettingsClick?: () => void;
  notificationCount?: number;
}

function ChamaHeader({
  userName,
  userAvatar,
  onBackClick,
  onNotificationClick,
  onSettingsClick,
  notificationCount = 3,
}: ChamaHeaderProps) {
  return (
    <header 
      className="bg-white border-b border-gray-200 relative"
      style={{ width: '412px', height: '60px' }}
    >
      {/* Back Arrow */}
      <button
        onClick={onBackClick}
        className="absolute flex items-center justify-center"
        style={{ 
          top: '21px',
          left: '7px'
        }}
        aria-label="Go back"
      >
        <ChevronLeft 
          style={{ 
            width: '10px', 
            height: '18px',
            strokeWidth: 3
          }} 
          className="text-gray-800"
        />
      </button>

      {/* Avatar and Greeting */}
      <div className="absolute flex items-center gap-2" style={{ top: '6px', left: '30px' }}>
        <div 
          className="rounded-full bg-gray-200 flex items-center justify-center overflow-hidden"
          style={{ width: '48px', height: '48px' }}
        >
          <img
            src={userAvatar}
            alt={userName}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '14px',
              lineHeight: '150%',
              letterSpacing: '0%',
            }}
            className="text-gray-900"
          >
            Welcome,
          </p>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: '14px',
              lineHeight: '150%',
              letterSpacing: '0%',
            }}
            className="text-gray-900"
          >
            {userName}!
          </p>
        </div>
      </div>

      {/* Notification Icon */}
      <button
        onClick={onNotificationClick}
        className="absolute relative flex items-center justify-center"
        style={{ 
          width: '24px', 
          height: '24px',
          top: '19px',
          left: '342px'
        }}
        aria-label="Notifications"
      >
        <Bell className="w-full h-full text-gray-900" />
        <span className="absolute -top-1 -right-1 bg-teal-600 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
          {notificationCount}
        </span>
      </button>

      {/* Settings Icon */}
      <button
        onClick={onSettingsClick}
        className="absolute flex items-center justify-center"
        style={{ 
          width: '24px', 
          height: '24px',
          top: '19px',
          left: '372px'
        }}
        aria-label="Settings"
      >
        <Settings className="w-full h-full text-gray-900" />
      </button>
    </header>
  );
}

// Demo Preview
export default function Demo() {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center py-8">
      <ChamaHeader
        userName="Hannah"
        userAvatar="/useravatar.svg"
        onBackClick={() => alert('Back clicked')}
        onNotificationClick={() => alert('Notifications clicked')}
        onSettingsClick={() => alert('Settings clicked')}
      />
    </div>
  );
}