'use client'

import { useState } from 'react'
import { Copy, Check, RefreshCw, FileText, Lightbulb, ClipboardList, ArrowRight, ShieldCheck, AlertCircle, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { copyToClipboard } from '@/lib/clipboard'

interface AgentResult {
  pipeline_stage?: string
  stage_name?: string
  analysis?: string
  recommendations?: string
  deliverables?: string
  next_steps?: string
  quality_checks?: string
}

interface ResultsSectionProps {
  result: AgentResult | null
  error: string | null
  loading: boolean
  onNewQuery: () => void
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return <h4 key={i} className="font-semibold text-sm mt-3 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## '))
          return <h3 key={i} className="font-semibold text-base mt-3 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# '))
          return <h2 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* '))
          return <li key={i} className="ml-4 list-disc text-sm">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line))
          return <li key={i} className="ml-4 list-decimal text-sm">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm">{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part
  )
}

function ResultCard({
  title,
  icon,
  content,
  accentColor,
}: {
  title: string
  icon: React.ReactNode
  content: string
  accentColor: string
}) {
  if (!content) return null
  return (
    <Card className="border border-border shadow-sm overflow-hidden">
      <div className={`h-1 ${accentColor}`} />
      <CardHeader className="pb-2 pt-4 px-5">
        <CardTitle className="text-sm font-semibold flex items-center gap-2 text-foreground">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        {renderMarkdown(content)}
      </CardContent>
    </Card>
  )
}

export default function ResultsSection({ result, error, loading, onNewQuery }: ResultsSectionProps) {
  const [copied, setCopied] = useState(false)

  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="p-6 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
          <div>
            <h3 className="font-semibold text-red-800 mb-1">Analysis Error</h3>
            <p className="text-sm text-red-700">{error}</p>
            <Button variant="outline" size="sm" onClick={onNewQuery} className="mt-3 gap-1.5">
              <RefreshCw className="h-3.5 w-3.5" />
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (loading) {
    return (
      <Card className="border-border">
        <CardContent className="p-10 flex flex-col items-center justify-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border-4 border-muted border-t-[#1e3a5f] animate-spin" />
          </div>
          <div className="text-center">
            <p className="font-medium text-foreground">Analyzing your research query...</p>
            <p className="text-sm text-muted-foreground mt-1">The AI is processing your request across the research pipeline</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!result) {
    return (
      <Card className="border-dashed border-2 border-border">
        <CardContent className="p-12 flex flex-col items-center justify-center text-center gap-4">
          <div className="p-4 rounded-full bg-muted">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">No Results Yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Select a pipeline stage and enter a research query above to get AI-powered analysis, recommendations, and quality checks.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const pipelineStage = result?.pipeline_stage ?? ''
  const stageName = result?.stage_name ?? ''
  const analysis = result?.analysis ?? ''
  const recommendations = result?.recommendations ?? ''
  const deliverables = result?.deliverables ?? ''
  const nextSteps = result?.next_steps ?? ''
  const qualityChecks = result?.quality_checks ?? ''

  const handleCopy = async () => {
    const text = [
      `Pipeline Stage: ${pipelineStage} - ${stageName}`,
      '',
      '--- Analysis ---',
      analysis,
      '',
      '--- Recommendations ---',
      recommendations,
      '',
      '--- Deliverables ---',
      deliverables,
      '',
      '--- Next Steps ---',
      nextSteps,
      '',
      '--- Quality Checks ---',
      qualityChecks,
    ].join('\n')
    const success = await copyToClipboard(text)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-foreground">Results</h2>
          {pipelineStage && (
            <Badge className="bg-[#1e3a5f] text-white hover:bg-[#1e3a5f] text-xs">
              Stage {pipelineStage}{stageName ? `: ${stageName}` : ''}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy} className="gap-1.5 text-xs">
            {copied ? <Check className="h-3.5 w-3.5 text-green-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy Results'}
          </Button>
          <Button variant="outline" size="sm" onClick={onNewQuery} className="gap-1.5 text-xs">
            <RefreshCw className="h-3.5 w-3.5" />
            New Query
          </Button>
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 gap-4">
        <ResultCard
          title="Analysis"
          icon={<FileText className="h-4 w-4 text-blue-600" />}
          content={analysis}
          accentColor="bg-blue-500"
        />
        <ResultCard
          title="Recommendations"
          icon={<Lightbulb className="h-4 w-4 text-amber-600" />}
          content={recommendations}
          accentColor="bg-amber-500"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ResultCard
            title="Deliverables"
            icon={<ClipboardList className="h-4 w-4 text-purple-600" />}
            content={deliverables}
            accentColor="bg-purple-500"
          />
          <ResultCard
            title="Next Steps"
            icon={<ArrowRight className="h-4 w-4 text-teal-600" />}
            content={nextSteps}
            accentColor="bg-teal-500"
          />
        </div>
        <ResultCard
          title="Quality Checks"
          icon={<ShieldCheck className="h-4 w-4 text-emerald-600" />}
          content={qualityChecks}
          accentColor="bg-emerald-500"
        />
      </div>
    </div>
  )
}
