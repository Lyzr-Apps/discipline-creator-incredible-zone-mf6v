'use client'

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { copyToClipboard } from '@/lib/clipboard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import {
  FiFilm,
  FiCamera,
  FiLayers,
  FiCopy,
  FiCheck,
  FiSearch,
  FiMenu,
  FiRefreshCw,
  FiClock,
  FiChevronLeft,
  FiSend,
  FiZap,
  FiTrash2,
  FiAlertCircle,
  FiSun,
  FiHash,
  FiPlay,
  FiImage,
  FiType,
  FiMusic,
  FiMessageCircle,
} from 'react-icons/fi'

// --- Constants ---
const AGENT_ID = '6998a9e55a9c7fdff31ee60e'
const STORAGE_KEY = 'instacreate_history'

const SUGGESTED_TOPICS = [
  'Morning Routines',
  'Atomic Habits',
  'Discipline Mindset',
  'Cold Exposure',
  'Journaling Practice',
]

const SAMPLE_DATA: ContentData = {
  topic: 'Building discipline through cold showers',
  reel_script: {
    hook: 'Most people quit within 10 seconds. Here is why those 10 seconds change everything.',
    script_scenes: [
      {
        scene_number: 1,
        visual_direction: 'Close-up of a hand turning the shower knob to cold. Slow-motion water droplets.',
        voiceover: 'Every morning, you have a choice. Stay comfortable, or step into growth.',
        duration: '3s',
      },
      {
        scene_number: 2,
        visual_direction: 'Person stepping into the cold shower, gasping. Raw, authentic reaction.',
        voiceover: 'That gasp? That is your nervous system rewiring. That is discipline being forged.',
        duration: '4s',
      },
      {
        scene_number: 3,
        visual_direction: 'Split screen: Person struggling vs. person calm under cold water (day 1 vs day 30).',
        voiceover: 'Day one is survival. Day thirty is mastery. The cold does not change. You do.',
        duration: '5s',
      },
      {
        scene_number: 4,
        visual_direction: 'Person stepping out confidently, toweling off with a calm expression.',
        voiceover: 'If you can do the hardest thing first, everything else becomes easier.',
        duration: '3s',
      },
    ],
    audio_suggestions: [
      'Dark cinematic ambient - Hans Zimmer style',
      'Motivational lo-fi beat with bass drop at scene 3',
      'Epic orchestral build-up, peaking at the transformation reveal',
    ],
    hashtags: [
      '#ColdShowerChallenge',
      '#DisciplineDaily',
      '#MorningRoutine',
      '#SelfDevelopment',
      '#MindOverMatter',
      '#GrowthMindset',
      '#ColdExposure',
    ],
    cta: 'Save this reel and try 30 days of cold showers. Comment DAY 1 when you start.',
  },
  post_caption: {
    opening_hook: 'I have taken a cold shower every day for 90 days. Here is what nobody tells you about it.',
    caption_body: 'Cold showers are not about the cold.\n\nThey are about proving to yourself that you can do hard things BEFORE the day even starts.\n\nHere is what changed for me:\n\n1. My stress response improved dramatically\n2. I stopped hitting snooze\n3. My focus in the first 2 hours doubled\n4. I built unshakable confidence in my ability to be uncomfortable\n\nThe science backs it up: cold exposure activates norepinephrine, reduces inflammation, and strengthens your vagus nerve.\n\nBut the real benefit? Mental toughness.\n\nWhen you voluntarily do something hard every single day, everything else feels manageable.',
    visual_suggestion: 'Minimalist split image: left side shows a steamy comfortable shower in warm tones, right side shows a cold shower with blue tones and a confident silhouette. Clean sans-serif text overlay with the hook.',
    hashtags: [
      '#ColdShowers',
      '#SelfImprovement',
      '#DisciplineEqualsFreedom',
      '#MentalToughness',
      '#BiohackingLife',
      '#MorningRoutine',
    ],
    cta: 'Double tap if you are ready to start. Drop your cold shower streak in the comments.',
  },
  carousel: {
    cover_slide: {
      headline: '5 Ways Cold Showers Build Unbreakable Discipline',
      visual_direction: 'Bold white text on dark blue gradient background. Subtle water droplet texture overlay. Clean modern typography.',
    },
    slides: [
      {
        slide_number: 1,
        headline: 'Rewires Your Stress Response',
        body_text: 'Cold exposure trains your sympathetic nervous system. Over time, your body learns to stay calm under pressure, not just in the shower but in life.',
        visual_direction: 'Brain illustration with neural pathways lighting up. Cool blue and white palette.',
      },
      {
        slide_number: 2,
        headline: 'Builds Decision Fatigue Resistance',
        body_text: 'By making the hardest decision first thing in the morning, every other choice becomes easier. You have already proven you can do hard things today.',
        visual_direction: 'Minimalist morning alarm clock illustration. Warm sunrise colors transitioning to cool blue.',
      },
      {
        slide_number: 3,
        headline: 'Boosts Natural Energy',
        body_text: 'Cold water triggers a 200-300% increase in norepinephrine, giving you clean, sustained energy without caffeine crashes.',
        visual_direction: 'Energy chart going upward. Green and blue gradient. Scientific but approachable.',
      },
      {
        slide_number: 4,
        headline: 'Creates a Keystone Habit',
        body_text: 'One disciplined act triggers a cascade of positive behaviors throughout your day. Cold showers become the anchor for your entire routine.',
        visual_direction: 'Dominoes falling in sequence, each labeled with positive habits. Clean infographic style.',
      },
      {
        slide_number: 5,
        headline: 'Proves You Are in Control',
        body_text: 'Every time you choose discomfort, you reclaim power over your impulses. This is the foundation of all self-development.',
        visual_direction: 'Person standing confidently on a mountain peak. Sunrise behind them. Empowering and aspirational.',
      },
    ],
    cta_slide: {
      cta_text: 'Start your 30-day cold shower challenge today.',
      visual_direction: 'Bold CTA button design. Warm orange gradient with white text. QR code or handle reference.',
    },
    caption: 'Cold showers changed my life. Not because of the cold itself but because of what it taught me about discipline.\n\nSwipe through to see the 5 ways cold showers build unbreakable mental strength.\n\nSave this for your morning routine transformation.',
    hashtags: [
      '#ColdShowerBenefits',
      '#DisciplineHacks',
      '#SelfDevelopmentTips',
      '#MindsetShift',
      '#HealthyHabits',
      '#PersonalGrowth',
    ],
    content_cta: 'Follow for daily self-development content. Share this with someone who needs a push.',
  },
}

// --- Types ---
interface ScriptScene {
  scene_number: number
  visual_direction: string
  voiceover: string
  duration: string
}

interface ReelScript {
  hook: string
  script_scenes: ScriptScene[]
  audio_suggestions: string[]
  hashtags: string[]
  cta: string
}

interface PostCaption {
  opening_hook: string
  caption_body: string
  visual_suggestion: string
  hashtags: string[]
  cta: string
}

interface CarouselSlide {
  slide_number: number
  headline: string
  body_text: string
  visual_direction: string
}

interface CarouselData {
  cover_slide: {
    headline: string
    visual_direction: string
  }
  slides: CarouselSlide[]
  cta_slide: {
    cta_text: string
    visual_direction: string
  }
  caption: string
  hashtags: string[]
  content_cta: string
}

interface ContentData {
  topic: string
  reel_script: ReelScript
  post_caption: PostCaption
  carousel: CarouselData
}

interface HistoryEntry {
  id: string
  topic: string
  date: string
  data: ContentData
}

// --- ErrorBoundary ---
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// --- Markdown Renderer ---
function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      part
    )
  )
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return (
            <h4 key={i} className="font-semibold text-sm mt-3 mb-1">
              {line.slice(4)}
            </h4>
          )
        if (line.startsWith('## '))
          return (
            <h3 key={i} className="font-semibold text-base mt-3 mb-1">
              {line.slice(3)}
            </h3>
          )
        if (line.startsWith('# '))
          return (
            <h2 key={i} className="font-bold text-lg mt-4 mb-2">
              {line.slice(2)}
            </h2>
          )
        if (line.startsWith('- ') || line.startsWith('* '))
          return (
            <li key={i} className="ml-4 list-disc text-sm">
              {formatInline(line.slice(2))}
            </li>
          )
        if (/^\d+\.\s/.test(line))
          return (
            <li key={i} className="ml-4 list-decimal text-sm">
              {formatInline(line.replace(/^\d+\.\s/, ''))}
            </li>
          )
        if (!line.trim()) return <div key={i} className="h-1" />
        return (
          <p key={i} className="text-sm">
            {formatInline(line)}
          </p>
        )
      })}
    </div>
  )
}

// --- Copy Button Component ---
function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const success = await copyToClipboard(text)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleCopy}
      className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
    >
      {copied ? (
        <>
          <FiCheck className="w-3 h-3 mr-1 text-green-600" />
          <span className="text-green-600">Copied!</span>
        </>
      ) : (
        <>
          <FiCopy className="w-3 h-3 mr-1" />
          {label ?? 'Copy'}
        </>
      )}
    </Button>
  )
}

// --- Section Header ---
function SectionHeader({ icon, title, copyText }: { icon: React.ReactNode; title: string; copyText?: string }) {
  return (
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <span className="text-primary">{icon}</span>
        <h4 className="font-medium text-sm text-foreground">{title}</h4>
      </div>
      {copyText ? <CopyButton text={copyText} /> : null}
    </div>
  )
}

// --- Hashtag Pills ---
function HashtagPills({ tags }: { tags: string[] }) {
  if (!Array.isArray(tags) || tags.length === 0) return null
  return (
    <div className="flex flex-wrap gap-1.5 mt-1">
      {tags.map((tag, i) => (
        <Badge key={i} variant="secondary" className="text-xs font-normal bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors">
          {tag}
        </Badge>
      ))}
    </div>
  )
}

// --- Glass Card Wrapper ---
function GlassCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-white/20 bg-card/75 backdrop-blur-lg shadow-xl ${className ?? ''}`}>
      {children}
    </div>
  )
}

// --- Reel Script Card ---
function ReelScriptCard({ data }: { data: ReelScript | undefined }) {
  if (!data) return null

  const allText = [
    `HOOK: ${data?.hook ?? ''}`,
    '',
    'SCENES:',
    ...(Array.isArray(data?.script_scenes)
      ? data.script_scenes.map(
          (s) =>
            `Scene ${s?.scene_number ?? ''} (${s?.duration ?? ''})\nVisual: ${s?.visual_direction ?? ''}\nVoiceover: ${s?.voiceover ?? ''}`
        )
      : []),
    '',
    'AUDIO SUGGESTIONS:',
    ...(Array.isArray(data?.audio_suggestions) ? data.audio_suggestions : []),
    '',
    `HASHTAGS: ${Array.isArray(data?.hashtags) ? data.hashtags.join(' ') : ''}`,
    '',
    `CTA: ${data?.cta ?? ''}`,
  ].join('\n')

  return (
    <GlassCard className="flex flex-col h-full">
      <div className="p-5 pb-3 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center">
              <FiFilm className="w-4.5 h-4.5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Reel Script</h3>
              <p className="text-xs text-muted-foreground">Short-form video content</p>
            </div>
          </div>
          <CopyButton text={allText} label="Copy All" />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-5 space-y-5">
          {/* Hook */}
          <div>
            <SectionHeader icon={<FiZap className="w-3.5 h-3.5" />} title="Hook" copyText={data?.hook ?? ''} />
            <p className="text-sm bg-primary/5 rounded-lg p-3 border border-primary/10 italic">{data?.hook ?? ''}</p>
          </div>

          {/* Scenes */}
          <div>
            <SectionHeader
              icon={<FiPlay className="w-3.5 h-3.5" />}
              title="Script Scenes"
              copyText={
                Array.isArray(data?.script_scenes)
                  ? data.script_scenes
                      .map(
                        (s) =>
                          `Scene ${s?.scene_number ?? ''} (${s?.duration ?? ''})\nVisual: ${s?.visual_direction ?? ''}\nVoiceover: ${s?.voiceover ?? ''}`
                      )
                      .join('\n\n')
                  : ''
              }
            />
            <div className="space-y-3">
              {Array.isArray(data?.script_scenes) &&
                data.script_scenes.map((scene, i) => (
                  <div key={i} className="bg-secondary/50 rounded-lg p-3 border border-border/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                        Scene {scene?.scene_number ?? i + 1}
                      </span>
                      <span className="text-xs text-muted-foreground">{scene?.duration ?? ''}</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex gap-2">
                        <FiImage className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                        <p className="text-xs text-muted-foreground">{scene?.visual_direction ?? ''}</p>
                      </div>
                      <div className="flex gap-2">
                        <FiMessageCircle className="w-3.5 h-3.5 text-foreground mt-0.5 shrink-0" />
                        <p className="text-sm text-foreground">{scene?.voiceover ?? ''}</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Audio Suggestions */}
          <div>
            <SectionHeader
              icon={<FiMusic className="w-3.5 h-3.5" />}
              title="Audio Suggestions"
              copyText={Array.isArray(data?.audio_suggestions) ? data.audio_suggestions.join('\n') : ''}
            />
            <div className="space-y-1.5">
              {Array.isArray(data?.audio_suggestions) &&
                data.audio_suggestions.map((suggestion, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-0.5">*</span>
                    <span>{suggestion}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Hashtags */}
          <div>
            <SectionHeader
              icon={<FiHash className="w-3.5 h-3.5" />}
              title="Hashtags"
              copyText={Array.isArray(data?.hashtags) ? data.hashtags.join(' ') : ''}
            />
            <HashtagPills tags={Array.isArray(data?.hashtags) ? data.hashtags : []} />
          </div>

          {/* CTA */}
          <div>
            <SectionHeader icon={<FiSend className="w-3.5 h-3.5" />} title="Call to Action" copyText={data?.cta ?? ''} />
            <p className="text-sm bg-accent/5 rounded-lg p-3 border border-accent/10 font-medium">{data?.cta ?? ''}</p>
          </div>
        </div>
      </ScrollArea>
    </GlassCard>
  )
}

// --- Post Caption Card ---
function PostCaptionCard({ data }: { data: PostCaption | undefined }) {
  if (!data) return null

  const allText = [
    `OPENING HOOK: ${data?.opening_hook ?? ''}`,
    '',
    `CAPTION:\n${data?.caption_body ?? ''}`,
    '',
    `VISUAL SUGGESTION: ${data?.visual_suggestion ?? ''}`,
    '',
    `HASHTAGS: ${Array.isArray(data?.hashtags) ? data.hashtags.join(' ') : ''}`,
    '',
    `CTA: ${data?.cta ?? ''}`,
  ].join('\n')

  return (
    <GlassCard className="flex flex-col h-full">
      <div className="p-5 pb-3 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center">
              <FiCamera className="w-4.5 h-4.5 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Static Post</h3>
              <p className="text-xs text-muted-foreground">Image post with caption</p>
            </div>
          </div>
          <CopyButton text={allText} label="Copy All" />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-5 space-y-5">
          {/* Opening Hook */}
          <div>
            <SectionHeader icon={<FiZap className="w-3.5 h-3.5" />} title="Opening Hook" copyText={data?.opening_hook ?? ''} />
            <p className="text-sm bg-accent/5 rounded-lg p-3 border border-accent/10 italic font-medium">{data?.opening_hook ?? ''}</p>
          </div>

          {/* Caption Body */}
          <div>
            <SectionHeader icon={<FiType className="w-3.5 h-3.5" />} title="Caption Body" copyText={data?.caption_body ?? ''} />
            <div className="text-sm bg-secondary/50 rounded-lg p-3 border border-border/30">
              {renderMarkdown(data?.caption_body ?? '')}
            </div>
          </div>

          {/* Visual Suggestion */}
          <div>
            <SectionHeader icon={<FiImage className="w-3.5 h-3.5" />} title="Visual Suggestion" copyText={data?.visual_suggestion ?? ''} />
            <p className="text-sm text-muted-foreground bg-secondary/30 rounded-lg p-3 border border-border/20">{data?.visual_suggestion ?? ''}</p>
          </div>

          {/* Hashtags */}
          <div>
            <SectionHeader
              icon={<FiHash className="w-3.5 h-3.5" />}
              title="Hashtags"
              copyText={Array.isArray(data?.hashtags) ? data.hashtags.join(' ') : ''}
            />
            <HashtagPills tags={Array.isArray(data?.hashtags) ? data.hashtags : []} />
          </div>

          {/* CTA */}
          <div>
            <SectionHeader icon={<FiSend className="w-3.5 h-3.5" />} title="Call to Action" copyText={data?.cta ?? ''} />
            <p className="text-sm bg-accent/5 rounded-lg p-3 border border-accent/10 font-medium">{data?.cta ?? ''}</p>
          </div>
        </div>
      </ScrollArea>
    </GlassCard>
  )
}

// --- Carousel Card ---
function CarouselCard({ data }: { data: CarouselData | undefined }) {
  if (!data) return null

  const allText = [
    `COVER SLIDE:\nHeadline: ${data?.cover_slide?.headline ?? ''}\nVisual: ${data?.cover_slide?.visual_direction ?? ''}`,
    '',
    'SLIDES:',
    ...(Array.isArray(data?.slides)
      ? data.slides.map(
          (s) =>
            `Slide ${s?.slide_number ?? ''}: ${s?.headline ?? ''}\n${s?.body_text ?? ''}\nVisual: ${s?.visual_direction ?? ''}`
        )
      : []),
    '',
    `CTA SLIDE:\n${data?.cta_slide?.cta_text ?? ''}\nVisual: ${data?.cta_slide?.visual_direction ?? ''}`,
    '',
    `CAPTION:\n${data?.caption ?? ''}`,
    '',
    `HASHTAGS: ${Array.isArray(data?.hashtags) ? data.hashtags.join(' ') : ''}`,
    '',
    `CTA: ${data?.content_cta ?? ''}`,
  ].join('\n')

  return (
    <GlassCard className="flex flex-col h-full">
      <div className="p-5 pb-3 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-orange-500/15 flex items-center justify-center">
              <FiLayers className="w-4.5 h-4.5 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Carousel</h3>
              <p className="text-xs text-muted-foreground">Multi-slide content</p>
            </div>
          </div>
          <CopyButton text={allText} label="Copy All" />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-5 space-y-5">
          {/* Cover Slide */}
          <div>
            <SectionHeader
              icon={<FiImage className="w-3.5 h-3.5" />}
              title="Cover Slide"
              copyText={`${data?.cover_slide?.headline ?? ''}\n${data?.cover_slide?.visual_direction ?? ''}`}
            />
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/15">
              <p className="font-semibold text-sm mb-1.5">{data?.cover_slide?.headline ?? ''}</p>
              <p className="text-xs text-muted-foreground">{data?.cover_slide?.visual_direction ?? ''}</p>
            </div>
          </div>

          {/* Slides */}
          <div>
            <SectionHeader
              icon={<FiLayers className="w-3.5 h-3.5" />}
              title="Content Slides"
              copyText={
                Array.isArray(data?.slides)
                  ? data.slides
                      .map(
                        (s) =>
                          `Slide ${s?.slide_number ?? ''}: ${s?.headline ?? ''}\n${s?.body_text ?? ''}\nVisual: ${s?.visual_direction ?? ''}`
                      )
                      .join('\n\n')
                  : ''
              }
            />
            <div className="space-y-3">
              {Array.isArray(data?.slides) &&
                data.slides.map((slide, i) => (
                  <div key={i} className="bg-secondary/50 rounded-lg p-3 border border-border/30">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-semibold text-orange-600 bg-orange-500/10 px-2 py-0.5 rounded-full">
                        Slide {slide?.slide_number ?? i + 1}
                      </span>
                      <span className="font-medium text-sm">{slide?.headline ?? ''}</span>
                    </div>
                    <p className="text-sm mb-2">{slide?.body_text ?? ''}</p>
                    <div className="flex gap-2">
                      <FiImage className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                      <p className="text-xs text-muted-foreground">{slide?.visual_direction ?? ''}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* CTA Slide */}
          <div>
            <SectionHeader
              icon={<FiSend className="w-3.5 h-3.5" />}
              title="CTA Slide"
              copyText={`${data?.cta_slide?.cta_text ?? ''}\n${data?.cta_slide?.visual_direction ?? ''}`}
            />
            <div className="bg-accent/5 rounded-lg p-3 border border-accent/10">
              <p className="font-medium text-sm mb-1">{data?.cta_slide?.cta_text ?? ''}</p>
              <p className="text-xs text-muted-foreground">{data?.cta_slide?.visual_direction ?? ''}</p>
            </div>
          </div>

          {/* Caption */}
          <div>
            <SectionHeader icon={<FiType className="w-3.5 h-3.5" />} title="Caption" copyText={data?.caption ?? ''} />
            <div className="text-sm bg-secondary/50 rounded-lg p-3 border border-border/30">
              {renderMarkdown(data?.caption ?? '')}
            </div>
          </div>

          {/* Hashtags */}
          <div>
            <SectionHeader
              icon={<FiHash className="w-3.5 h-3.5" />}
              title="Hashtags"
              copyText={Array.isArray(data?.hashtags) ? data.hashtags.join(' ') : ''}
            />
            <HashtagPills tags={Array.isArray(data?.hashtags) ? data.hashtags : []} />
          </div>

          {/* Content CTA */}
          <div>
            <SectionHeader icon={<FiSend className="w-3.5 h-3.5" />} title="Content CTA" copyText={data?.content_cta ?? ''} />
            <p className="text-sm bg-accent/5 rounded-lg p-3 border border-accent/10 font-medium">{data?.content_cta ?? ''}</p>
          </div>
        </div>
      </ScrollArea>
    </GlassCard>
  )
}

// --- Skeleton Cards ---
function SkeletonCard() {
  return (
    <GlassCard>
      <div className="p-5 pb-3 border-b border-border/50">
        <div className="flex items-center gap-2.5">
          <Skeleton className="w-9 h-9 rounded-lg" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-32" />
          </div>
        </div>
      </div>
      <div className="p-5 space-y-4">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-16 w-full rounded-lg" />
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-4 w-20" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-10 w-full rounded-lg" />
      </div>
    </GlassCard>
  )
}

// --- History Sidebar Item ---
function HistoryItemRow({
  item,
  isActive,
  onClick,
  onDelete,
}: {
  item: HistoryEntry
  isActive: boolean
  onClick: () => void
  onDelete: () => void
}) {
  return (
    <div
      onClick={onClick}
      className={`p-3 rounded-lg cursor-pointer transition-all duration-200 group ${isActive ? 'bg-primary/10 border border-primary/20' : 'hover:bg-secondary/60 border border-transparent'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate text-foreground">{item?.topic ?? 'Untitled'}</p>
          <div className="flex items-center gap-1.5 mt-1">
            <FiClock className="w-3 h-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{item?.date ?? ''}</span>
          </div>
          <div className="flex items-center gap-2 mt-1.5">
            <FiFilm className="w-3 h-3 text-primary" />
            <FiCamera className="w-3 h-3 text-accent" />
            <FiLayers className="w-3 h-3 text-orange-600" />
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete()
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
        >
          <FiTrash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}

// --- Agent Status ---
function AgentStatus({ isActive }: { isActive: boolean }) {
  return (
    <GlassCard className="mt-8">
      <div className="p-4">
        <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
          <FiZap className="w-4 h-4 text-primary" />
          Agent Status
        </h4>
        <div className="flex items-center gap-3 bg-secondary/40 rounded-lg p-3 border border-border/30">
          <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${isActive ? 'bg-green-500 animate-pulse' : 'bg-muted-foreground/40'}`} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground">Content Coordinator</p>
            <p className="text-xs text-muted-foreground truncate">
              Manager agent -- generates reel scripts, post captions, and carousel content
            </p>
          </div>
          <Badge variant={isActive ? 'default' : 'secondary'} className="text-xs shrink-0">
            {isActive ? 'Active' : 'Idle'}
          </Badge>
        </div>
      </div>
    </GlassCard>
  )
}

// === MAIN PAGE ===
export default function Page() {
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [contentData, setContentData] = useState<ContentData | null>(null)
  const [showSample, setShowSample] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          setHistory(parsed)
        }
      }
    } catch {
      // Ignore parse errors
    }
  }, [])

  // Save history to localStorage
  const saveHistory = useCallback((items: HistoryEntry[]) => {
    setHistory(items)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore storage errors
    }
  }, [])

  // Robust response parsing
  const parseResponse = useCallback((result: any): ContentData | null => {
    let data = result?.response?.result

    // Try parsing string responses
    if (typeof data === 'string') {
      try {
        data = JSON.parse(data)
      } catch {
        // Not JSON string
      }
    }

    // Check if data.text contains JSON
    if (typeof data?.text === 'string') {
      try {
        const textParsed = JSON.parse(data.text)
        if (textParsed?.reel_script || textParsed?.post_caption || textParsed?.carousel) {
          data = textParsed
        }
      } catch {
        // Not JSON in text
      }
    }

    // Check result.response.message
    if (!data?.reel_script && result?.response?.message) {
      try {
        const msgParsed = JSON.parse(result.response.message)
        if (msgParsed?.reel_script || msgParsed?.post_caption || msgParsed?.carousel) {
          data = msgParsed
        }
      } catch {
        // Not JSON in message
      }
    }

    // Check raw_response
    if (!data?.reel_script && result?.raw_response) {
      try {
        const rawParsed = JSON.parse(result.raw_response)
        if (rawParsed?.reel_script || rawParsed?.post_caption || rawParsed?.carousel) {
          data = rawParsed
        }
      } catch {
        // Not JSON in raw
      }
    }

    // Validate we have at least one section
    if (data?.reel_script || data?.post_caption || data?.carousel) {
      return {
        topic: data?.topic ?? '',
        reel_script: data?.reel_script ?? null,
        post_caption: data?.post_caption ?? null,
        carousel: data?.carousel ?? null,
      } as ContentData
    }

    return null
  }, [])

  // Generate content
  const handleGenerate = useCallback(
    async (inputTopic?: string) => {
      const topicToUse = inputTopic ?? topic
      if (!topicToUse.trim()) return

      setLoading(true)
      setError(null)
      setActiveAgentId(AGENT_ID)
      setActiveHistoryId(null)

      try {
        const result = await callAIAgent(
          `Create a complete Instagram content package about: ${topicToUse.trim()}`,
          AGENT_ID
        )

        if (result.success) {
          const parsed = parseResponse(result)
          if (parsed) {
            const newData = { ...parsed, topic: topicToUse.trim() }
            setContentData(newData)
            setShowSample(false)

            // Save to history
            const historyItem: HistoryEntry = {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
              topic: topicToUse.trim(),
              date: new Date().toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              }),
              data: newData,
            }
            saveHistory([historyItem, ...history])
          } else {
            setError('Could not parse agent response. The response format was unexpected. Please try again.')
          }
        } else {
          setError(result?.error ?? 'Failed to generate content. Please try again.')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.')
      } finally {
        setLoading(false)
        setActiveAgentId(null)
      }
    },
    [topic, history, parseResponse, saveHistory]
  )

  // Load from history
  const loadFromHistory = useCallback((item: HistoryEntry) => {
    setContentData(item.data)
    setTopic(item.topic)
    setActiveHistoryId(item.id)
    setShowSample(false)
    setError(null)
    setSidebarOpen(false)
  }, [])

  // Delete history item
  const deleteHistoryItem = useCallback(
    (id: string) => {
      const updated = history.filter((h) => h.id !== id)
      saveHistory(updated)
      if (activeHistoryId === id) {
        setActiveHistoryId(null)
      }
    },
    [history, activeHistoryId, saveHistory]
  )

  // Filtered history
  const filteredHistory = searchQuery.trim()
    ? history.filter((h) => h?.topic?.toLowerCase()?.includes(searchQuery.toLowerCase()))
    : history

  // Display data: sample or real
  const displayData = showSample ? SAMPLE_DATA : contentData
  const hasContent = displayData !== null

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background text-foreground">
        {/* Sidebar Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed top-0 left-0 z-50 h-full w-72 bg-card/95 backdrop-blur-xl border-r border-border/50 shadow-2xl transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-border/50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <FiClock className="w-4 h-4 text-primary" />
                  History
                </h3>
                <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg hover:bg-secondary/60 transition-colors">
                  <FiChevronLeft className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <div className="relative">
                <FiSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search history..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 h-8 text-sm bg-secondary/50 border-border/40"
                />
              </div>
            </div>
            <ScrollArea className="flex-1 p-3">
              {filteredHistory.length === 0 ? (
                <div className="text-center py-8">
                  <FiClock className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    {searchQuery ? 'No matching results' : 'No history yet'}
                  </p>
                  <p className="text-xs text-muted-foreground/60 mt-1">
                    {searchQuery ? 'Try a different search' : 'Generate content to see it here'}
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {filteredHistory.map((item) => (
                    <HistoryItemRow
                      key={item.id}
                      item={item}
                      isActive={activeHistoryId === item.id}
                      onClick={() => loadFromHistory(item)}
                      onDelete={() => deleteHistoryItem(item.id)}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </aside>

        {/* Main Content */}
        <div className="min-h-screen">
          {/* Header */}
          <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSidebarOpen(true)}
                    className="p-2 rounded-lg hover:bg-secondary/60 transition-colors"
                    aria-label="Open history sidebar"
                  >
                    <FiMenu className="w-5 h-5 text-foreground" />
                  </button>
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
                      <FiSun className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h1 className="text-lg font-bold text-foreground tracking-tight">InstaCreate</h1>
                      <p className="text-xs text-muted-foreground hidden sm:block">Instagram Content Generator for Self-Development</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Label htmlFor="sample-toggle" className="text-xs text-muted-foreground hidden sm:inline">
                    Sample Data
                  </Label>
                  <Switch
                    id="sample-toggle"
                    checked={showSample}
                    onCheckedChange={(checked) => {
                      setShowSample(checked)
                      if (checked) {
                        setError(null)
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            {/* Input Section */}
            <GlassCard className="mb-6">
              <div className="p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 relative">
                    <Input
                      ref={inputRef}
                      placeholder="e.g., Building discipline through cold showers"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !loading) {
                          handleGenerate()
                        }
                      }}
                      disabled={loading}
                      className="h-11 text-sm bg-background/80 border-border/50 pl-4 pr-4 placeholder:text-muted-foreground/60"
                    />
                  </div>
                  <Button
                    onClick={() => handleGenerate()}
                    disabled={loading || !topic.trim()}
                    className="h-11 px-6 bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                  >
                    {loading ? (
                      <>
                        <FiRefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Crafting your content package...
                      </>
                    ) : (
                      <>
                        <FiZap className="w-4 h-4 mr-2" />
                        Generate Content
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </GlassCard>

            {/* Error State */}
            {error && (
              <GlassCard className="mb-6">
                <div className="p-4 flex items-start gap-3">
                  <FiAlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-destructive">Generation Failed</p>
                    <p className="text-sm text-muted-foreground mt-1">{error}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setError(null)
                      handleGenerate()
                    }}
                    disabled={!topic.trim()}
                    className="shrink-0"
                  >
                    <FiRefreshCw className="w-3.5 h-3.5 mr-1.5" />
                    Retry
                  </Button>
                </div>
              </GlassCard>
            )}

            {/* Loading State */}
            {loading && (
              <div>
                <div className="text-center mb-5">
                  <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                    <FiRefreshCw className="w-4 h-4 animate-spin text-primary" />
                    Crafting your content package...
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                </div>
              </div>
            )}

            {/* Content Cards */}
            {!loading && hasContent && (
              <div>
                {displayData?.topic && (
                  <div className="mb-5 flex items-center gap-2">
                    <Badge variant="secondary" className="text-sm font-normal py-1 px-3">
                      Topic: {displayData.topic}
                    </Badge>
                    {showSample && (
                      <Badge variant="outline" className="text-xs font-normal text-muted-foreground">
                        Sample Data
                      </Badge>
                    )}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" style={{ alignItems: 'start' }}>
                  <ReelScriptCard data={displayData?.reel_script} />
                  <PostCaptionCard data={displayData?.post_caption} />
                  <CarouselCard data={displayData?.carousel} />
                </div>

                {/* Action Row */}
                <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
                  <Button
                    variant="outline"
                    onClick={() => handleGenerate()}
                    disabled={loading || !topic.trim()}
                    className="w-full sm:w-auto"
                  >
                    <FiRefreshCw className="w-4 h-4 mr-2" />
                    Generate Again
                  </Button>
                  <Separator orientation="vertical" className="h-6 hidden sm:block" />
                  <div className="flex flex-wrap items-center gap-2 justify-center">
                    <span className="text-xs text-muted-foreground mr-1">Try:</span>
                    {SUGGESTED_TOPICS.map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          setTopic(t)
                          handleGenerate(t)
                        }}
                        disabled={loading}
                        className="text-xs px-3 py-1.5 rounded-full bg-secondary/60 hover:bg-primary/10 hover:text-primary border border-border/40 hover:border-primary/30 transition-all duration-200 disabled:opacity-50"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!loading && !hasContent && !error && (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/10">
                  <FiSun className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Create Your Content Package</h2>
                <p className="text-sm text-muted-foreground max-w-md mx-auto mb-8">
                  Enter a self-development topic above and generate a complete Instagram content package
                  including a reel script, static post caption, and carousel slides.
                </p>
                <div className="mb-6">
                  <p className="text-xs text-muted-foreground mb-3 font-medium uppercase tracking-wider">Trending Topics</p>
                  <div className="flex flex-wrap items-center gap-2 justify-center max-w-lg mx-auto">
                    {SUGGESTED_TOPICS.map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          setTopic(t)
                          handleGenerate(t)
                        }}
                        disabled={loading}
                        className="text-sm px-4 py-2 rounded-full bg-card/75 backdrop-blur-lg hover:bg-primary/10 hover:text-primary border border-border/40 hover:border-primary/30 transition-all duration-200 shadow-sm hover:shadow-md"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-10">
                  <div className="p-4 rounded-xl bg-card/50 backdrop-blur border border-border/30">
                    <FiFilm className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-sm font-medium text-foreground">Reel Script</p>
                    <p className="text-xs text-muted-foreground mt-1">Hook, scenes, audio, and CTA</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card/50 backdrop-blur border border-border/30">
                    <FiCamera className="w-6 h-6 text-accent mx-auto mb-2" />
                    <p className="text-sm font-medium text-foreground">Static Post</p>
                    <p className="text-xs text-muted-foreground mt-1">Caption, visuals, and hashtags</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card/50 backdrop-blur border border-border/30">
                    <FiLayers className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                    <p className="text-sm font-medium text-foreground">Carousel</p>
                    <p className="text-xs text-muted-foreground mt-1">Multi-slide educational content</p>
                  </div>
                </div>
              </div>
            )}

            {/* Agent Status */}
            <AgentStatus isActive={activeAgentId !== null} />
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}
