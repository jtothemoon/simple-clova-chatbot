'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import ClovaLogo from './ClovaLogo';

interface StreamingMessageProps {
  message: string;
  isLoading: boolean;
}

export default function StreamingMessage({ message, isLoading }: StreamingMessageProps) {
  if (!isLoading) return null;

  const AIAvatar = () => (
    <Avatar className="w-8 h-8 sm:w-9 sm:h-9">
      <AvatarFallback style={{ backgroundColor: '#05D686' }} className="text-white text-xs sm:text-sm font-medium">
        <ClovaLogo size="avatar" />
      </AvatarFallback>
    </Avatar>
  );

  // 스트리밍 메시지가 있을 때
  if (message) {
    return (
      <div className="flex flex-row-reverse gap-3 animate-in fade-in-0 slide-in-from-bottom-2 duration-300 mt-4">
        {/* 아바타 */}
        <div className="flex-shrink-0 mt-1">
          <AIAvatar />
        </div>
        
        {/* 메시지 버블 */}
        <div className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl px-3 py-2 sm:px-4 sm:py-3 lg:px-4 lg:py-3 xl:px-5 xl:py-4 shadow-sm transition-all duration-300 ease-out max-w-[85%] sm:max-w-[80%] lg:max-w-[75%] xl:max-w-[70%]">
          <div className="text-xs sm:text-sm text-gray-500 mb-1">
            클로바 스튜디오
          </div>
          <div className="whitespace-pre-wrap text-sm sm:text-base lg:text-lg xl:text-xl leading-relaxed expanding-text">
            {message}
            <span className="inline-block w-0.5 h-4 ml-1 animate-pulse" style={{ backgroundColor: '#05D686' }}></span>
          </div>
        </div>
      </div>
    );
  }

  // 로딩 상태 (스트리밍 시작 전)
  return (
    <div className="flex flex-row-reverse gap-3 animate-in fade-in-0 slide-in-from-bottom-2 duration-300 mt-4">
      {/* 아바타 */}
      <div className="flex-shrink-0 mt-1">
        <AIAvatar />
      </div>
      
      {/* 로딩 버블 */}
      <div className="bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl px-3 py-2 sm:px-4 sm:py-3 lg:px-4 lg:py-3 shadow-sm">
        <div className="text-xs sm:text-sm text-gray-500 mb-1">클로바 스튜디오</div>
        <div className="flex space-x-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 rounded-full animate-bounce"
              style={{ backgroundColor: '#05D686', animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}