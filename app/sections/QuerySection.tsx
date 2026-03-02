'use client'

import { Send, X, Loader2, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

interface QuerySectionProps {
  query: string
  onQueryChange: (val: string) => void
  selectedStage: number | null
  onClearStage: () => void
  loading: boolean
  onSubmit: () => void
  onClear: () => void
}

const STAGE_NAMES: Record<number, string> = {
  1: 'Research Goal Framing',
  2: 'Research Alignment & Portfolio Validation',
  3: 'Audience & Sample Design',
  4: 'Survey Instrument Design',
  5: 'Question Logic & Validation',
  6: 'Trend Continuity Checks',
  7: 'Data Collection Planning',
  8: 'Data Quality Assurance',
  9: 'Analysis Framework Design',
  10: 'Insight Generation',
  11: 'Cross-Geography & Cross-Industry Cuts',
  12: 'Executive Summary & Narrative',
  13: 'Insight Activation & Reuse',
}

const QUICK_PROMPTS = [
  'Help me frame research goals for a B2B technology survey',
  'Validate my survey against the existing RIC portfolio',
  'Design a cross-geography sample plan for 5 markets',
  'Review my survey questions for logic and bias',
  'Generate executive summary from these findings',
]

export default function QuerySection({
  query,
  onQueryChange,
  selectedStage,
  onClearStage,
  loading,
  onSubmit,
  onClear,
}: QuerySectionProps) {
  const stageName = selectedStage ? STAGE_NAMES[selectedStage] : null

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && query.trim() && !loading) {
      onSubmit()
    }
  }

  return (
    <Card className="border-2 border-border shadow-sm">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Research Query</h2>
          {stageName ? (
            <Badge variant="secondary" className="gap-1.5 pl-3 pr-2 py-1 text-xs font-medium bg-[#1e3a5f]/10 text-[#1e3a5f] border border-[#1e3a5f]/20">
              Stage {selectedStage}: {stageName}
              <button onClick={onClearStage} className="ml-1 hover:bg-black/10 rounded-full p-0.5 transition-colors">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ) : (
            <Badge variant="outline" className="text-xs text-muted-foreground">Auto-detect stage</Badge>
          )}
        </div>

        <Textarea
          placeholder="Describe your research challenge or question. Select a pipeline stage above for targeted guidance, or let the AI auto-detect the relevant stage..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={4}
          className="resize-none text-sm border-border focus-visible:ring-[#1e3a5f]/30"
          disabled={loading}
        />

        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Zap className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">Quick Start Prompts</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => onQueryChange(prompt)}
                disabled={loading}
                className="text-xs px-3 py-1.5 rounded-full bg-muted hover:bg-muted/80 text-foreground border border-border transition-colors duration-150 disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <Button
            onClick={onSubmit}
            disabled={!query.trim() || loading}
            className="bg-[#1e3a5f] hover:bg-[#152d4d] text-white gap-2 px-6"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Submit Query
              </>
            )}
          </Button>
          <Button
            variant="outline"
            onClick={onClear}
            disabled={loading && !query.trim()}
            className="gap-1.5"
          >
            <X className="h-4 w-4" />
            Clear
          </Button>
          <span className="text-xs text-muted-foreground ml-auto hidden sm:inline">Ctrl+Enter to submit</span>
        </div>
      </CardContent>
    </Card>
  )
}
