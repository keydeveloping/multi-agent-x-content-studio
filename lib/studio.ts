export type StudioRequest = {
  niche: string
  audience: string
  objective: string
  sourceContext: string
  references: string
  tone: string
  format: string
}

export type StudioResponse = {
  research: string
  strategist: string
  writer: string
  editor: string
  finalPack: string
  notes: string[]
  mode: 'mock' | 'mimo-ready'
}

function bullets(lines: string[]) {
  return lines.map((x) => `• ${x}`).join('\n')
}

export function buildMockStudioResponse(input: StudioRequest): StudioResponse {
  const angle = input.objective || 'grow authority and engagement'
  const niche = input.niche || 'AI builders'
  const audience = input.audience || 'founders and operators'
  const refs = input.references
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean)
    .slice(0, 5)

  return {
    mode: 'mock',
    research: bullets([
      `Primary niche: ${niche}`,
      `Target audience: ${audience}`,
      `Goal: ${angle}`,
      `Key opportunity: package raw insight into short, repeatable X content systems.`,
      `Recommended hook style: sharp claim + proof + actionable takeaway.`,
      `Reference assets detected: ${refs.length || 0}.`,
    ]),
    strategist: bullets([
      `Content pillar #1: operator lessons from real experiments.`,
      `Content pillar #2: workflow teardown and system design.`,
      `Content pillar #3: practical build-in-public updates.`,
      `Best format: ${input.format || 'thread + single-post variants'}.`,
      `Tone: ${input.tone || 'clear, sharp, operator-style'}.`,
      `CTA: ask readers to reply with their bottleneck or DM for deeper breakdown.`,
    ]),
    writer: `Hook options:\n1. Most people don't need more AI tools. They need better content systems.\n2. I stopped writing random tweets and built a multi-agent content workflow instead.\n3. If your X growth feels random, your workflow is problem — not your ideas.\n\nDraft thread:\n1/ Most creators treat content like inspiration. Operators treat it like pipeline.\n2/ My pipeline starts with research: extract signal from notes, links, experiments, and live observations.\n3/ Then a strategist agent converts that signal into angles, hooks, and post structures.\n4/ A writer agent drafts thread variants for different intent: authority, conversion, distribution.\n5/ An editor agent compresses language, sharpens claims, and removes fluff.\n6/ Result: one raw idea becomes several high-quality posts with consistent voice.\n7/ That is what I am building with Multi-Agent X Content Studio.\n8/ Goal: help builders and operators ship clearer content, faster.\n\nSingle-post version:\nRandom posting feels productive until you realize there's no system behind it. I am building a multi-agent X content workflow that turns raw research into hooks, threads, edits, and final posts — fast.`,
    editor: bullets([
      'Remove generic phrases and swap for measurable claims.',
      'Keep sentence lengths tighter for mobile reading.',
      'Lead with one contrarian statement in the first line.',
      'End with one specific CTA, not multiple asks.',
      'Turn long paragraphs into one-idea-per-line formatting for X.',
    ]),
    finalPack: `FINAL ASSET PACK\n\nPrimary Thread Title\nHow I turned messy research into a repeatable X content system\n\nBest Hook\nMost people don’t need more AI tools. They need better content systems.\n\nCTA\nReply \"studio\" if you want the workflow breakdown.\n\nPublishing Notes\n- Post during active audience window.\n- Use first reply for proof/screenshot/link.\n- Recycle hook into shorter follow-up post after 24h.\n\nSuggested deliverables\n- 1 authority thread\n- 2 short punch posts\n- 1 carousel/script outline\n- 1 CTA reply template`,
    notes: [
      'This MVP runs in mock mode by default. Add MiMo API adapter to switch to live generation.',
      'Designed to strengthen grant/application narrative: real multi-agent workflow, not generic chat UI.',
      'Best demo flow: paste notes -> generate research -> strategy -> draft -> final post pack.',
    ],
  }
}
