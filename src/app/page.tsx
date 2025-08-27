'use client';

import { useState, useEffect, useRef } from 'react';
import { Message } from '@/types/message';
import Header from '@/components/Header';
import Suggestions from '@/components/Suggestions';
import MessageBubble from '@/components/MessageBubble';
import StreamingMessage from '@/components/StreamingMessage';
import ChatInput from '@/components/ChatInput';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');
  const [displayedMessage, setDisplayedMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    "네이버 클로바 스튜디오에 대해 알려줘",
    "AI 모델 성능 비교해줘",
    "개발 도움말이 필요해"
  ];

  // 부드러운 타이핑 애니메이션
  useEffect(() => {
    if (streamingMessage && streamingMessage !== displayedMessage) {
      const timer = setTimeout(() => {
        setDisplayedMessage(streamingMessage);
      }, 50); // 50ms 딜레이로 더 자연스럽게
      return () => clearTimeout(timer);
    }
  }, [streamingMessage, displayedMessage]);

  // 자동 스크롤 - 새 메시지나 스트리밍 중일 때 (전체 페이지 스크롤)
  useEffect(() => {
    const scrollToBottom = () => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'end'
        });
      }
    };

    // 메시지가 추가되거나 스트리밍 중일 때 스크롤
    if (messages.length > 0 || displayedMessage) {
      scrollToBottom();
    }
  }, [messages, displayedMessage]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setStreamingMessage('');
    setDisplayedMessage('');

    try {
      // 스트리밍 API 호출
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.text,
          messages: messages.map(msg => ({
            role: msg.isUser ? 'user' : 'assistant',
            content: msg.text
          }))
        })
      });

      if (response.ok && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullContent = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.content) {
                  fullContent += data.content;
                  setStreamingMessage(fullContent);
                }
              } catch {
                // 파싱 오류는 무시
                continue;
              }
            }
          }
        }

        // 스트리밍 완료 후 메시지에 추가
        if (fullContent) {
          const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: fullContent,
            isUser: false,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, aiMessage]);
        }
      } else {
        throw new Error('API 호출 실패');
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "죄송합니다. 응답을 생성하는 중 오류가 발생했습니다. 다시 시도해주세요.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setStreamingMessage('');
      setDisplayedMessage('');
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleReset = () => {
    setMessages([]);
    setInputValue('');
    setIsLoading(false);
    setStreamingMessage('');
    setDisplayedMessage('');
  };

  const isInitialState = messages.length === 0;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white via-emerald-50 to-emerald-100 overflow-x-hidden">
      {/* 초기 상태 - 중앙 정렬 */}
      {isInitialState && (
        <div className="min-h-screen flex flex-col items-center justify-center px-4">
          <Header isInitialState={true} />
          <Suggestions 
            suggestions={suggestions} 
            onSuggestionClick={handleSuggestionClick} 
          />
          <ChatInput
            value={inputValue}
            onChange={setInputValue}
            onSend={handleSendMessage}
            onKeyPress={handleKeyPress}
            isLoading={isLoading}
            isInitialState={true}
          />
        </div>
      )}
      
      {/* 채팅 상태 - 클로드 스타일 레이아웃 */}
      {!isInitialState && (
        <div className="flex flex-col min-h-screen">
          <Header isInitialState={false} onReset={handleReset} />
          
          {/* 메시지 영역 */}
          <div className="flex-1 w-full max-w-4xl mx-auto px-4 pb-32">
            <div className="space-y-4">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
            </div>

            <StreamingMessage 
              message={displayedMessage} 
              isLoading={isLoading} 
            />
            
            {/* 스크롤 앵커 */}
            <div ref={messagesEndRef} />
          </div>
          
          <ChatInput
            value={inputValue}
            onChange={setInputValue}
            onSend={handleSendMessage}
            onKeyPress={handleKeyPress}
            isLoading={isLoading}
            isInitialState={false}
          />
        </div>
      )}
    </div>
  );
}
