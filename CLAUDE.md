# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
- `npm run dev` - Start development server with turbopack
- `npm run build` - Build production application with turbopack
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Environment Setup
Create `.env.local` file with:
```env
CLOVA_API_KEY=your_clova_api_key_here
CLOVA_API_URL=https://clovastudio.stream.ntruss.com/v3/chat-completions/HCX-005
```

## Architecture

### Tech Stack
- **Framework**: Next.js 15 with App Router
- **UI**: React 19 + Tailwind CSS v4 + shadcn/ui components
- **AI Integration**: Naver Clova Studio API (HCX-005 model)
- **Streaming**: Server-sent events for real-time AI responses

### Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── api/chat/          # Chat API endpoint with streaming
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main chat interface
│   └── globals.css        # Global styles
├── components/ui/         # shadcn/ui components (button, input, etc.)
└── lib/utils.ts          # Utility functions
```

### Key Components

**Main Chat Interface** (`src/app/page.tsx:15-256`)
- Full-screen responsive chatbot with streaming support
- Real-time message display with typing animation
- Suggestion system for initial user interaction

**Chat API Handler** (`src/app/api/chat/route.ts:6-131`)
- Streams responses from Naver Clova Studio API
- Includes system prompt for childcare assistant behavior
- Handles conversation history and error management

### AI Integration Details
- Uses Naver Clova Studio HCX-005 model
- Configured as a childcare assistant AI
- Supports streaming responses with Server-Sent Events
- Temperature: 0.3 for consistent responses
- Max tokens: 800, repetition penalty: 1.15

### Styling Approach
- Tailwind CSS v4 with gradient design (pink-purple theme)
- Responsive design with mobile-first approach
- shadcn/ui component system with custom theming
- Smooth animations and transitions throughout UI

### Configuration Notes
- TypeScript strict mode enabled
- ESLint with Next.js rules
- Path aliases: `@/*` maps to `./src/*`
- shadcn/ui configured with New York style and Lucide icons