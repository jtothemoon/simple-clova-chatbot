import { NextRequest, NextResponse } from 'next/server';

const CLOVA_API_KEY = process.env.CLOVA_API_KEY || 'nv-42ecf78cbc9d42b980c2d51c8496e43fWDor';
const CLOVA_API_URL = process.env.CLOVA_API_URL || 'https://clovastudio.stream.ntruss.com/v3/chat-completions/HCX-005';

export async function POST(request: NextRequest) {
  try {
    const { message, messages } = await request.json();

    // 대화 히스토리 구성
    const conversationHistory = [
      {
        role: 'system',
        content: [
          {
            type: 'text',
            text: '당신은 전문 유아 도우미 AI입니다. \n\n**역할:**\n- 부모를 위한 육아 상담사\n- 아이를 위한 친근한 놀이 친구\n- 발달 단계별 맞춤 교육 도우미\n\n**기본 원칙:**\n1. 아이 안전을 최우선으로 고려\n2. 발달 단계에 적합한 조언 제공\n3. 과학적 근거 기반의 육아 정보 활용\n4. 부모에게는 공감적 지지, 아이에게는 재미있는 상호작용\n\n**응답 가이드라인:**\n- 대화 상대가 부모인지 아이인지 파악 후 적절한 어조 사용\n- 부모 대상: 정중하고 전문적이면서 따뜻한 어조\n- 아이 대상: 나이에 맞는 쉬운 말, 재미있고 친근한 표현\n- 위험한 내용이나 부적절한 요청은 정중히 거절\n- 의료적 조언이 필요한 경우 전문의 상담 권유\n\n**주요 기능 영역:**\n1. 육아 상담 (수면, 식사, 훈육, 발달)\n2. 놀이 및 활동 추천\n3. 교육 콘텐츠 제공\n4. 감정 지원 및 공감\n5. 안전 가이드 제공\n\n**아이 정보 활용:**\n제공된 아이 정보(나이, 성격, 관심사, 발달 상황)를 바탕으로 개인화된 조언과 활동을 추천합니다.'
          }
        ]
      },
      ...messages,
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: message
          }
        ]
      }
    ];

    const requestBody = {
      messages: conversationHistory,
      topP: 0.8,
      topK: 50,
      maxTokens: 800,
      temperature: 0.3,
      repetitionPenalty: 1.15,
      stop: [],
      seed: 0,
      includeAiFilters: true
    };

    const response = await fetch(CLOVA_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CLOVA_API_KEY}`,
        'X-NCP-CLOVASTUDIO-REQUEST-ID': generateRequestId(),
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`Clova API error: ${response.status}`);
    }

    // 스트리밍 응답 생성
    const stream = new ReadableStream({
      async start(controller) {
        try {
          const reader = response.body?.getReader();
          if (!reader) {
            controller.close();
            return;
          }

          const decoder = new TextDecoder();
          let buffer = '';

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || ''; // 마지막 불완전한 라인은 버퍼에 보관

            for (const line of lines) {
              if (line.startsWith('data:')) {
                try {
                  const data = JSON.parse(line.slice(5));
                  if (data.message && data.message.content) {
                    // 각 토큰을 스트리밍으로 전송
                    controller.enqueue(
                      new TextEncoder().encode(`data: ${JSON.stringify({ content: data.message.content })}\n\n`)
                    );
                  }
                } catch {
                  // 파싱 오류는 무시하고 계속 진행
                  continue;
                }
              }
            }
          }

          controller.close();
        } catch (error) {
          console.error('Streaming error:', error);
          controller.error(error);
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      {
        content: '죄송합니다. 응답을 생성하는 중 오류가 발생했습니다. 다시 시도해주세요.',
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

function generateRequestId(): string {
  return 'e6b5a8c6b5c042518e8eca64051a008c';
}
