# Simple Chatbot with Naver Clova Studio

Next.js 15 + React 19 + Tailwind CSS v4 + shadcn/ui를 사용한 현대적인 챗봇 시스템입니다.

## 🚀 주요 기능

- **전체 화면 챗봇 인터페이스** - 반응형 디자인
- **네이버 클로바 AI 연동** - 실제 AI 응답
- **대화 히스토리 관리** - 연속적인 대화 지원
- **현대적인 UI/UX** - 핑크-보라 그라데이션 디자인
- **제안 질문 시스템** - 사용자 경험 향상

## 🛠️ 기술 스택

- **Frontend**: Next.js 15, React 19
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **AI Integration**: Naver Clova Studio API
- **Language**: TypeScript

## 📦 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
CLOVA_API_KEY=your_clova_api_key_here
CLOVA_API_URL=https://clovastudio.stream.ntruss.com/v3/chat-completions/HCX-005
```

### 3. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하세요.

## 🔧 네이버 클로바 API 설정

### 1. API 키 발급
- [Naver Cloud Platform](https://www.ncloud.com/)에서 계정 생성
- Clova Studio 서비스 활성화
- API 키 발급

### 2. API 설정
- `HCX-005` 모델 사용
- Stream 모드 지원
- 적절한 요청 ID 설정

## 🎨 디자인 특징

- **미니멀한 디자인**: 깔끔하고 현대적인 인터페이스
- **그라데이션 포인트**: 핑크-보라 그라데이션으로 시각적 매력
- **반응형 레이아웃**: 모바일과 데스크톱 모두 지원
- **부드러운 애니메이션**: 로딩 상태와 호버 효과

## 📱 사용 방법

1. **제안 질문 클릭**: 초기 화면의 제안 질문을 클릭하여 빠르게 시작
2. **직접 입력**: 입력창에 원하는 질문을 입력
3. **Enter 키**: Enter 키로 메시지 전송
4. **대화 연속**: 이전 대화 내용을 바탕으로 연속적인 대화 가능

## 🔒 보안 고려사항

- API 키는 환경 변수로 관리
- 클라이언트 사이드에서 API 키 노출 방지
- 적절한 에러 핸들링

## 🚧 향후 개선 계획

- [ ] 다크모드 지원
- [ ] 대화 내보내기 기능
- [ ] 다국어 지원
- [ ] 음성 입력 지원
- [ ] 대화 히스토리 저장

## 📄 라이선스

MIT License

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해주세요.
