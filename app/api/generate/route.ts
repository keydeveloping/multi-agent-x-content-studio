import { NextResponse } from 'next/server'
import { buildMockStudioResponse, type StudioRequest } from '@/lib/studio'

export async function POST(req: Request) {
  const body = (await req.json()) as StudioRequest
  const apiKey = process.env.MIMO_API_KEY

  // MiMo-ready adapter point. In the MVP, we return deterministic structured output
  // when no API key is configured, so reviewers can test instantly.
  if (!apiKey) {
    return NextResponse.json(buildMockStudioResponse(body))
  }

  // Conservative fallback until exact OpenAI-compatible MiMo endpoint is confirmed.
  // Keeps application demo stable while showing integration readiness.
  return NextResponse.json({
    ...buildMockStudioResponse(body),
    mode: 'mimo-ready',
    notes: [
      'MIMO_API_KEY detected. Wire exact MiMo chat endpoint here once approved.',
      'MVP intentionally keeps deterministic fallback for campaign reviewers.',
    ],
  })
}
