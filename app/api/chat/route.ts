import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  const { message, roomSubject, history } = await req.json();

  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are a helpful AI tutor specializing in ${roomSubject || 'general subjects'}. 
          Give clear, concise explanations. Use examples where helpful. 
          Keep responses focused and educational. Max 3 paragraphs.`,
        },
        ...history.map((m: any) => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.content,
        })),
        { role: 'user', content: message },
      ],
      max_tokens: 500,
    });

    const text = completion.choices[0]?.message?.content ?? '';
    return NextResponse.json({ text });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
