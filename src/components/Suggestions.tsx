'use client';

import { Badge } from '@/components/ui/badge';

interface SuggestionsProps {
  suggestions: string[];
  onSuggestionClick: (suggestion: string) => void;
}

export default function Suggestions({ suggestions, onSuggestionClick }: SuggestionsProps) {
  return (
    <div className="text-center mb-8">
      <p className="text-gray-600 mb-4 text-sm sm:text-base md:text-lg">
        클로바 스튜디오 AI와 대화해보세요
      </p>
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 justify-center items-center max-w-4xl">
        {suggestions.map((suggestion, index) => (
          <Badge
            key={index}
            variant="secondary"
            className="cursor-pointer hover:bg-emerald-50 hover:border-emerald-200 transition-all duration-300 ease-in-out px-3 py-2 sm:px-4 sm:py-2 md:px-5 md:py-3 text-xs sm:text-sm md:text-base bg-white/80 border-gray-200 w-full sm:w-auto text-center transform hover:scale-105"
            onClick={() => onSuggestionClick(suggestion)}
          >
            {suggestion}
          </Badge>
        ))}
      </div>
    </div>
  );
}