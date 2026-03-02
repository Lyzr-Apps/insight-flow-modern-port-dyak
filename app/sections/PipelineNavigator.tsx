'use client'

import { Check } from 'lucide-react'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

interface PipelineNavigatorProps {
  selectedStage: number | null
  onStageSelect: (stage: number) => void
}

const STAGES = [
  { num: 1, name: 'Research Goal Framing', desc: 'Define objectives, hypotheses, and success criteria', group: 'planning' },
  { num: 2, name: 'Research Alignment & Portfolio Validation', desc: 'Validate against existing research portfolio', group: 'planning' },
  { num: 3, name: 'Audience & Sample Design', desc: 'Define target audiences and sampling strategy', group: 'planning' },
  { num: 4, name: 'Survey Instrument Design', desc: 'Design questionnaire structure and flow', group: 'design' },
  { num: 5, name: 'Question Logic & Validation', desc: 'Validate question logic, bias, and routing', group: 'design' },
  { num: 6, name: 'Trend Continuity Checks', desc: 'Ensure consistency with historical data', group: 'design' },
  { num: 7, name: 'Data Collection Planning', desc: 'Plan fieldwork, timing, and methodology', group: 'execution' },
  { num: 8, name: 'Data Quality Assurance', desc: 'Monitor data quality and cleansing rules', group: 'execution' },
  { num: 9, name: 'Analysis Framework Design', desc: 'Define analysis plan and statistical methods', group: 'analysis' },
  { num: 10, name: 'Insight Generation', desc: 'Extract meaningful insights from data', group: 'analysis' },
  { num: 11, name: 'Cross-Geography & Cross-Industry Cuts', desc: 'Segment analysis across markets and verticals', group: 'analysis' },
  { num: 12, name: 'Executive Summary & Narrative', desc: 'Craft compelling research narratives', group: 'delivery' },
  { num: 13, name: 'Insight Activation & Reuse', desc: 'Operationalize insights for business impact', group: 'delivery' },
]

const GROUP_COLORS: Record<string, { bg: string; border: string; text: string; badge: string; activeBg: string }> = {
  planning: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', badge: 'bg-blue-100 text-blue-700', activeBg: 'bg-blue-600' },
  design: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', badge: 'bg-purple-100 text-purple-700', activeBg: 'bg-purple-600' },
  execution: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-700', activeBg: 'bg-emerald-600' },
  analysis: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', badge: 'bg-orange-100 text-orange-700', activeBg: 'bg-orange-600' },
  delivery: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', badge: 'bg-teal-100 text-teal-700', activeBg: 'bg-teal-600' },
}

const GROUP_LABELS: Record<string, string> = {
  planning: 'Planning',
  design: 'Design',
  execution: 'Execution',
  analysis: 'Analysis',
  delivery: 'Delivery',
}

export default function PipelineNavigator({ selectedStage, onStageSelect }: PipelineNavigatorProps) {
  const groups = ['planning', 'design', 'execution', 'analysis', 'delivery']

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Pipeline Stages</h2>
        <div className="flex gap-2 flex-wrap">
          {groups.map(g => (
            <span key={g} className={`text-xs px-2 py-0.5 rounded-full font-medium ${GROUP_COLORS[g].badge}`}>
              {GROUP_LABELS[g]}
            </span>
          ))}
        </div>
      </div>
      <ScrollArea className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 pb-2">
          {STAGES.map(stage => {
            const colors = GROUP_COLORS[stage.group]
            const isSelected = selectedStage === stage.num
            return (
              <button
                key={stage.num}
                onClick={() => onStageSelect(stage.num)}
                className={`relative text-left p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md ${isSelected ? `${colors.activeBg} text-white border-transparent shadow-lg scale-[1.02]` : `${colors.bg} ${colors.border} hover:border-opacity-80`}`}
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${isSelected ? 'bg-white/25 text-white' : `${colors.badge}`}`}>
                    {isSelected ? <Check className="h-3.5 w-3.5" /> : stage.num}
                  </span>
                  <span className={`text-sm font-semibold leading-tight ${isSelected ? 'text-white' : colors.text}`}>
                    {stage.name}
                  </span>
                </div>
                <p className={`text-xs leading-snug ml-[38px] ${isSelected ? 'text-white/80' : 'text-muted-foreground'}`}>
                  {stage.desc}
                </p>
              </button>
            )
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  )
}
