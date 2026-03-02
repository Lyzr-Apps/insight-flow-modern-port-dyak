'use client'

import { Sparkles, BarChart3 } from 'lucide-react'

interface HeroSectionProps {
  sampleMode: boolean
  onSampleModeChange: (val: boolean) => void
}

export default function HeroSection({ sampleMode, onSampleModeChange }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#1e3a5f] via-[#1e3a5f] to-[#0f2847] text-white p-8 md:p-12 shadow-xl">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-teal-400 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-purple-500 to-transparent rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <BarChart3 className="h-7 w-7 text-teal-300" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">RIC Research Intelligence Center</h1>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-4 w-4 text-teal-300" />
            <span className="text-sm font-medium text-teal-200 tracking-wide uppercase">AI-Powered 13-Stage Research Pipeline</span>
          </div>
          <p className="text-sm md:text-base text-blue-100/80 max-w-2xl leading-relaxed">
            End-to-end AI guidance for research operations — from survey goal framing through insight activation. Navigate any stage of the pipeline for expert analysis, recommendations, and quality assurance.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2.5 border border-white/20">
          <span className="text-sm font-medium text-blue-100">Sample Data</span>
          <button
            onClick={() => onSampleModeChange(!sampleMode)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${sampleMode ? 'bg-teal-400' : 'bg-white/20'}`}
            aria-label="Toggle sample data"
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${sampleMode ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>
    </section>
  )
}
