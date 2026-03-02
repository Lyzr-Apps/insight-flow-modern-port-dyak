'use client'

import React, { useState, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bot, CheckCircle, Loader2 } from 'lucide-react'

import HeroSection from './sections/HeroSection'
import PipelineNavigator from './sections/PipelineNavigator'
import QuerySection from './sections/QuerySection'
import ResultsSection from './sections/ResultsSection'

const AGENT_ID = '69a536f5d59147c2c2e3d0e3'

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

const SAMPLE_RESULT = {
  pipeline_stage: '1',
  stage_name: 'Research Goal Framing',
  analysis: '## Research Goal Assessment\n\nBased on your B2B technology survey objectives, here is a comprehensive analysis:\n\n**Primary Research Objective:** Understanding enterprise cloud adoption patterns across mid-market and enterprise segments.\n\n**Key Focus Areas:**\n- Current cloud infrastructure maturity levels\n- Decision-making frameworks for cloud migration\n- Budget allocation trends for 2025-2026\n- Vendor evaluation criteria and switching triggers\n\n### Hypothesis Framework\n\n1. **H1:** Mid-market companies (500-2000 employees) prioritize cost efficiency over scalability when evaluating cloud solutions\n2. **H2:** Security and compliance concerns are the primary barriers to cloud adoption in regulated industries\n3. **H3:** Multi-cloud strategies are increasingly preferred over single-vendor approaches',
  recommendations: '**Strategic Recommendations:**\n\n1. **Narrow the scope** to 3-4 core research questions that directly support business decisions\n2. **Define measurable KPIs** for each research objective (e.g., "Identify top 5 cloud adoption barriers with statistical significance")\n3. **Establish a benchmark baseline** using existing industry reports (Gartner, Forrester) before primary research\n4. **Create stakeholder alignment document** mapping each research goal to specific business decisions it will inform\n5. **Set realistic timelines** — allow 2-3 weeks for goal refinement before instrument design\n\n- Prioritize goals that have direct revenue or cost impact\n- Consider both qualitative and quantitative methods for validation\n- Ensure goals are SMART (Specific, Measurable, Achievable, Relevant, Time-bound)',
  deliverables: '**Key Deliverables for Stage 1:**\n\n1. Research Brief Document (2-3 pages)\n2. Hypothesis Matrix with testable propositions\n3. Stakeholder Sign-off Sheet\n4. Research Timeline & Milestones\n5. Budget Estimate (preliminary)\n\n- All deliverables should be reviewed by the research sponsor before proceeding to Stage 2',
  next_steps: '1. Share the Research Brief with key stakeholders for review and alignment\n2. Schedule a 60-minute goal refinement workshop with the project team\n3. Move to **Stage 2: Research Alignment & Portfolio Validation** to check for existing studies that may overlap\n4. Begin preliminary literature review for benchmark data\n5. Draft the initial research proposal for budget approval',
  quality_checks: '**Quality Validation Points:**\n\n- Are research goals specific enough to generate testable hypotheses?\n- Do the goals align with documented business decisions or strategy?\n- Is there a clear link between each goal and expected deliverables?\n- Have all relevant stakeholders been consulted during goal framing?\n- Are the timelines realistic given available resources?\n- Is the scope manageable within budget constraints?\n\n**Red Flags to Watch:**\n- Goals that are too broad or vague\n- Missing stakeholder buy-in\n- No connection to business outcomes',
}

interface AgentResult {
  pipeline_stage?: string
  stage_name?: string
  analysis?: string
  recommendations?: string
  deliverables?: string
  next_steps?: string
  quality_checks?: string
}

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

export default function Page() {
  const [selectedStage, setSelectedStage] = useState<number | null>(null)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AgentResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [sampleMode, setSampleMode] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)

  const handleSampleModeChange = useCallback((val: boolean) => {
    setSampleMode(val)
    if (val) {
      setResult(SAMPLE_RESULT)
      setQuery('Help me frame research goals for a B2B technology survey')
      setSelectedStage(1)
      setError(null)
    } else {
      setResult(null)
      setQuery('')
      setSelectedStage(null)
      setError(null)
    }
  }, [])

  const handleStageSelect = useCallback((stage: number) => {
    setSelectedStage(prev => prev === stage ? null : stage)
  }, [])

  const handleSubmit = useCallback(async () => {
    if (!query.trim() || loading) return
    setLoading(true)
    setError(null)
    setResult(null)
    setSampleMode(false)
    setActiveAgentId(AGENT_ID)

    const prefix = selectedStage
      ? `[Pipeline Stage ${selectedStage}: ${STAGE_NAMES[selectedStage] ?? ''}] `
      : ''

    try {
      const res = await callAIAgent(prefix + query, AGENT_ID)
      if (res.success && res.response?.status === 'success') {
        setResult(res.response.result as AgentResult)
      } else {
        setError(res.response?.message || res.error || 'Request failed. Please try again.')
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.')
    }

    setActiveAgentId(null)
    setLoading(false)
  }, [query, selectedStage, loading])

  const handleClear = useCallback(() => {
    setQuery('')
    setSelectedStage(null)
    setResult(null)
    setError(null)
    setSampleMode(false)
  }, [])

  const handleNewQuery = useCallback(() => {
    setResult(null)
    setError(null)
    setQuery('')
    setSampleMode(false)
  }, [])

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
          <HeroSection sampleMode={sampleMode} onSampleModeChange={handleSampleModeChange} />
          <PipelineNavigator selectedStage={selectedStage} onStageSelect={handleStageSelect} />
          <QuerySection
            query={query}
            onQueryChange={setQuery}
            selectedStage={selectedStage}
            onClearStage={() => setSelectedStage(null)}
            loading={loading}
            onSubmit={handleSubmit}
            onClear={handleClear}
          />
          <ResultsSection
            result={result}
            error={error}
            loading={loading}
            onNewQuery={handleNewQuery}
          />

          <Card className="border border-border bg-white shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bot className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">RIC Research Intelligence Agent</span>
                  <Badge variant="outline" className="text-xs">13-Stage Pipeline</Badge>
                </div>
                <div className="flex items-center gap-2">
                  {activeAgentId === AGENT_ID ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
                      <span className="text-xs text-blue-600 font-medium">Processing</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-xs text-emerald-600 font-medium">Ready</span>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ErrorBoundary>
  )
}
