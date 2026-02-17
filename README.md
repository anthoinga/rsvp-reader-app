# RSVP Reader App

A Next.js application built on the **Next.js + AI Integration Framework** with Anthropic Claude API integration, featuring production-ready security and scalability.

## ✨ Latest Updates

**February 17, 2026 - Android 16 Material Design 3 UI Overhaul**
- 🎨 Complete Material Design 3 implementation
- ♿ WCAG 2.1 Level AA accessibility compliance
- 📱 Enhanced mobile responsiveness
- 🌗 Refined dark/light theme support
- 🎭 Professional animations and transitions
- See [UI_AUDIT_REPORT.md](./UI_AUDIT_REPORT.md) for details

## Features

- **AI Integration**: Anthropic Claude API (Haiku model for cost-effective responses)
- **Speed Reading**: RSVP (Rapid Serial Visual Presentation) word-by-word reading
- **Material Design 3**: Android 16-aligned modern UI with professional polish
- **Accessibility**: WCAG 2.1 AA compliant with keyboard navigation and reduced motion support
- **Security**: Comprehensive middleware with CSP, rate limiting, and input sanitization
- **Scalability**: Edge-ready architecture with built-in caching support
- **TypeScript**: Full type safety across the application
- **Responsive Design**: Optimized for mobile, tablet, and desktop

## Project Structure

```
rsvp-reader-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts          # AI endpoint with rate limiting
│   │   ├── types/
│   │   │   └── index.ts              # TypeScript interfaces
│   │   └── page.tsx                  # Main entry point
│   └── middleware.ts                 # Security headers
├── .env.local                        # Environment configuration
└── package.json
```

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Edit `.env.local` and add your Anthropic API key:

```bash
ANTHROPIC_API_KEY=your-actual-api-key-here
```

Get your API key from: https://console.anthropic.com/

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Usage

### POST /api/chat

Send AI queries to the Claude API.

**Request:**
```json
{
  "query": "Your question here",
  "language": "en",
  "context": {
    "additionalInfo": "any relevant context"
  }
}
```

**Response:**
```json
{
  "response": "AI generated response",
  "tokensUsed": 125
}
```

**Rate Limiting:**
- 5 requests per minute per IP (default)
- Returns 429 status code when exceeded

### Testing the API

```bash
# Test the endpoint
curl http://localhost:3000/api/chat \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"query":"Hello, how are you?","language":"en"}'
```

## Security Features

### Implemented Protection

- **Rate Limiting**: In-memory rate limiting (5 req/min per IP)
- **Input Sanitization**: Length limits and HTML tag removal
- **Security Headers**:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `X-XSS-Protection: 1; mode=block`
  - Content Security Policy (CSP)
- **Error Handling**: Sanitized error messages (no sensitive data leakage)

### Customizing Rate Limits

Edit `src/app/api/chat/route.ts`:

```typescript
// Conservative (public-facing)
if (!rateLimit(ip, 3, 60000)) // 3 req/min

// Standard (authenticated)
if (!rateLimit(ip, 10, 60000)) // 10 req/min

// Generous (internal tools)
if (!rateLimit(ip, 100, 60000)) // 100 req/min
```

## AI Model Configuration

### Current Setup

- **Model**: `claude-3-haiku-20240307`
- **Cost**: ~$0.00025 per 1k tokens
- **Max Tokens**: 500 per response

### Upgrading to More Capable Models

For complex reasoning tasks, edit `src/app/api/chat/route.ts`:

```typescript
// Balanced performance
model: 'claude-3-sonnet-20240229'  // $0.003 per 1k tokens

// Maximum capability
model: 'claude-3-opus-20240229'    // $0.015 per 1k tokens
```

## Customization

### System Prompt

Customize the AI's behavior in `src/app/api/chat/route.ts`:

```typescript
function buildSystemPrompt(language: string, context: any): string {
  return `You are a specialized assistant for [YOUR USE CASE].

Context: ${JSON.stringify(context)}

Instructions:
- [Your specific instructions]
- [Tone and style guidelines]
- [Output format requirements]`;
}
```

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Important**: Add `ANTHROPIC_API_KEY` to your Vercel project's environment variables in the dashboard.

### Docker

```bash
# Build image
docker build -t rsvp-reader-app .

# Run container
docker run -p 3000:3000 -e ANTHROPIC_API_KEY=your-key rsvp-reader-app
```

## Cost Estimation

At 10,000 requests/month with Claude Haiku:
- **AI API**: ~$2.50/month
- **Hosting** (Vercel Hobby): Free - $20/month
- **Total**: ~$3-23/month

## Development

### Build for Production

```bash
npm run build
npm start
```

### Run Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

## Troubleshooting

### API Key Issues

```bash
# Verify your API key is set
cat .env.local | grep ANTHROPIC

# Test the API key directly
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: YOUR_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "content-type: application/json" \
  -d '{"model":"claude-3-haiku-20240307","max_tokens":10,"messages":[{"role":"user","content":"Hi"}]}'
```

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next node_modules/.cache
npm install
npm run build
```

## Resources

- [Anthropic API Documentation](https://docs.anthropic.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Material Design 3](https://m3.material.io/)

## Project Documentation

- 📋 [**Product Roadmap**](./ROADMAP.md) - Comprehensive 8-phase development plan
- 📊 [**UI Audit Report**](./UI_AUDIT_REPORT.md) - Detailed analysis of Material Design 3 upgrade
- 🏗️ **Architecture**: See [Project Structure](#project-structure) above

## License

MIT - Adapt freely for any use case

---

**Framework Version**: 1.0
**Created**: 2026-02-17
