'use client';

import { Message } from '@/types/message';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import ClovaLogo from './ClovaLogo';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const UserAvatar = () => (
    <Avatar className="w-8 h-8 sm:w-9 sm:h-9">
      <AvatarFallback className="bg-blue-500 text-white text-xs sm:text-sm font-medium">
        사용자
      </AvatarFallback>
    </Avatar>
  );

  const AIAvatar = () => (
    <Avatar className="w-8 h-8 sm:w-9 sm:h-9">
      <AvatarFallback style={{ backgroundColor: '#05D686' }} className="text-white text-xs sm:text-sm font-medium">
        <ClovaLogo size="avatar" />
      </AvatarFallback>
    </Avatar>
  );

  return (
    <div
      className={`flex ${message.isUser ? 'flex-row' : 'flex-row-reverse'} gap-3 animate-in fade-in-0 slide-in-from-bottom-2 duration-500 message-container`}
    >
      {/* 아바타 */}
      <div className="flex-shrink-0 mt-1">
        {message.isUser ? <UserAvatar /> : <AIAvatar />}
      </div>
      
      {/* 메시지 버블 */}
      <div
        className={`max-w-[85%] sm:max-w-[80%] lg:max-w-[75%] xl:max-w-[70%] rounded-2xl px-3 py-2 sm:px-4 sm:py-3 lg:px-4 lg:py-3 xl:px-5 xl:py-4 ${
          message.isUser 
            ? 'bg-blue-500 text-white' 
            : 'bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-800'
        } shadow-sm transition-all duration-300 ease-out`}
      >
        <div className={`text-xs sm:text-sm mb-1 ${message.isUser ? 'text-blue-100' : 'text-gray-500'}`}>
          {message.isUser ? '사용자' : '클로바 스튜디오'}
        </div>
        <div className="whitespace-pre-wrap text-sm sm:text-base lg:text-lg xl:text-xl leading-relaxed expanding-text">
          {message.text}
        </div>
      </div>
    </div>
  );
}