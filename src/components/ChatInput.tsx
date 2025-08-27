'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  isLoading: boolean;
  isInitialState: boolean;
}

export default function ChatInput({ 
  value, 
  onChange, 
  onSend, 
  onKeyPress, 
  isLoading, 
  isInitialState 
}: ChatInputProps) {
  const SendIcon = () => (
    <svg
      className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
      />
    </svg>
  );

  if (isInitialState) {
    return (
      <div className="w-full max-w-2xl sm:max-w-3xl flex flex-col sm:flex-row gap-2 sm:gap-3 lg:gap-4">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={onKeyPress}
          placeholder="클로바 스튜디오에게 무엇이든 물어보세요"
          className="flex-1 rounded-full border-gray-200 focus:border-emerald-400 focus:ring-emerald-400 bg-white/90 backdrop-blur-sm text-sm sm:text-base lg:text-lg px-4 py-3 sm:px-5 sm:py-3 lg:px-6 lg:py-4 transition-all duration-300 ease-in-out"
          disabled={isLoading}
        />
        <Button
          onClick={onSend}
          disabled={!value.trim() || isLoading}
          className="rounded-full text-white px-4 py-3 sm:px-6 sm:py-3 lg:px-8 lg:py-4 w-full sm:w-auto transition-all duration-300 ease-in-out transform hover:scale-105 disabled:transform-none hover:opacity-90"
          style={{ backgroundColor: '#05D686' }}
        >
          <SendIcon />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 w-full bg-gradient-to-t from-white via-white to-transparent pt-4 pb-4 sm:pb-6 z-50">
      <div className="w-full max-w-4xl mx-auto px-4 flex flex-col sm:flex-row gap-2 sm:gap-3 lg:gap-4">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={onKeyPress}
          placeholder=""
          className="flex-1 rounded-full border-gray-200 focus:border-emerald-400 focus:ring-emerald-400 bg-white/90 backdrop-blur-sm text-sm sm:text-base lg:text-lg px-4 py-3 sm:px-5 sm:py-3 lg:px-6 lg:py-4 transition-all duration-300 ease-in-out"
          disabled={isLoading}
        />
        <Button
          onClick={onSend}
          disabled={!value.trim() || isLoading}
          className="rounded-full text-white px-4 py-3 sm:px-6 sm:py-3 lg:px-8 lg:py-4 w-full sm:w-auto transition-all duration-300 ease-in-out transform hover:scale-105 disabled:transform-none hover:opacity-90"
          style={{ backgroundColor: '#05D686' }}
        >
          <SendIcon />
        </Button>
      </div>
    </div>
  );
}