import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  const { subject, topic } = await req.json();

  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are a quiz generator. Generate exactly 5 multiple choice questions about the given subject.
Return ONLY a JSON array with this exact format, no other text:
[
  {
    "id": "1",
    "question": "question text",
    "options": ["option A", "option B", "option C", "option D"],
    "correctAnswer": 0
  }
]
correctAnswer is the index (0-3) of the correct option.`,
        },
        {
          role: 'user',
          content: `Generate 5 quiz questions about ${subject}${topic ? ` focusing on ${topic}` : ''}.`,
        },
      ],
      max_tokens: 1500,
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const raw = completion.choices[0]?.message?.content ?? '{}';
    const parsed = JSON.parse(raw);
    const questions = Array.isArray(parsed) ? parsed : parsed.questions ?? [];
    return NextResponse.json({ questions });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
