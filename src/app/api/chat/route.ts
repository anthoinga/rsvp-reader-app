import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

export const dynamic = 'force-dynamic';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

// Rate limiting map (in-memory, scales to Redis if needed)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function rateLimit(ip: string, maxRequests = 5, windowMs = 60000): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count >= maxRequests) return false;
  record.count++;
  return true;
}

// Auto-cleanup every 5 minutes
setInterval(() => {
  const now = Date.now();
  Array.from(rateLimitMap.entries()).forEach(([ip, record]) => {
    if (now > record.resetTime) rateLimitMap.delete(ip);
  });
}, 5 * 60 * 1000);

function sanitizeInput(input: string): string {
  if (typeof input !== 'string') throw new Error('Invalid input type');
  if (input.length > 2000) input = input.slice(0, 2000);
  return input.replace(/[<>]/g, '').trim();
}

export async function POST(request: NextRequest) {
  try {
    // Apply rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
    if (!rateLimit(ip)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded' },
        { status: 429 }
      );
    }

    // Parse and validate
    const body = await request.json();
    const { query, language = 'en', context = {} } = body;

    if (!query) {
      return NextResponse.json({ error: 'Query required' }, { status: 400 });
    }

    const sanitizedQuery = sanitizeInput(query);

    // Build system prompt (customize per use case)
    const systemPrompt = buildSystemPrompt(language, context);

    // Call AI
    const message = await anthropic.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: sanitizedQuery }],
    });

    const responseText = message.content[0].type === 'text'
      ? message.content[0].text
      : 'Unable to generate response';

    return NextResponse.json({
      response: responseText,
      tokensUsed: message.usage.input_tokens + message.usage.output_tokens,
    });

  } catch (error: any) {
    console.error('AI API error:', error);
    return NextResponse.json({ error: 'Unable to process request' }, { status: 500 });
  }
}

function buildSystemPrompt(language: string, context: any): string {
  const languageName = language === 'es' ? 'Spanish' : 'English';

  return `You are Claude, a helpful AI assistant.

Language: Respond in ${languageName}

Instructions:
- Provide clear, informative, and engaging responses
- Write in complete sentences with proper grammar
- Keep responses comprehensive but not overly verbose (aim for 2-4 paragraphs)
- Be conversational and friendly
- Provide specific details and examples when relevant
- Do NOT use brackets, parentheses, or special formatting around individual words
- Write naturally as you would in any conversation

${context && Object.keys(context).length > 0 ? `Context: ${JSON.stringify(context)}` : ''}`;
}
