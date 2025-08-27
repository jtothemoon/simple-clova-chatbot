'use client';

import ClovaLogo from './ClovaLogo';

interface HeaderProps {
  isInitialState: boolean;
  onReset?: () => void;
}

export default function Header({ isInitialState, onReset }: HeaderProps) {
  const Logo = ({ size }: { size: 'small' | 'large' }) => (
    <div 
      className={`inline-flex items-center justify-center ${
        size === 'large' 
          ? 'w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16' 
          : 'w-8 h-8'
      } rounded-full ${
        size === 'large' ? 'mb-3 sm:mb-4 md:mb-6' : 'mb-2'
      } ${
        size === 'small' && onReset ? 'cursor-pointer hover:scale-105 transition-transform duration-200' : ''
      }`}
      style={{ backgroundColor: '#05D686' }}
      onClick={size === 'small' && onReset ? onReset : undefined}
    >
      <ClovaLogo size={size} />
    </div>
  );

  if (isInitialState) {
    return (
      <div className="text-center mb-8 sm:mb-10">
        <Logo size="large" />
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
          네이버 클로바 스튜디오
        </h1>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-4 pb-2">
      <div className="text-center">
        <Logo size="small" />
        <h1 className="text-sm font-semibold text-gray-600">
          클로바 스튜디오
        </h1>
      </div>
    </div>
  );
}