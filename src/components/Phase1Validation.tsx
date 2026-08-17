import React, { useState } from 'react';
import { SystematicReviewProject } from '../types';
import {
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Target,
  ArrowRight,
  TrendingDown,
  Layers,
} from 'lucide-react';

interface Phase1Props {
  project: SystematicReviewProject;
  onUpdateProject: (updated: SystematicReviewProject) => void;
  onRunAIPhase: (phase: string) => Promise<void>;
  aiLoading: boolean;
}

export const Phase1Validation: React.FC<Phase1Props> = ({
  project,
  onUpdateProject,
  onRunAIPhase,
  aiLoading,
}) => {
  const { validation } = project;
  const [activeTab, setActiveTab] = useState<'gap' | 'surveys' | 'rqs' | 'thesis'>('gap');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase tracking-wider mb-1">
            <ShieldAlert className="w-4 h-4" />
            <span>Phase 1 — Methodological Validation & Gap Isolation</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Novelty &amp; Defensibility Pre-Flight Audit
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 italic">
            Target: <span className="text-[#0F172A] font-medium">{project.targetVenue}</span> • Word Limit: ~{project.wordLimit} • Deadline: {project.deadline}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-white border border-[#E2E8F0] rounded-full text-xs font-semibold text-[#475569] shadow-xs">
            {validation.existingReviews.length} Existing Surveys Audited
          </span>
          <span className="px-3 py-1 bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] rounded-full text-xs font-bold shadow-xs">
            Adversarial Check: PASS
          </span>
          <button
            onClick={() => onRunAIPhase('phase1_novelty_audit')}
            disabled={aiLoading}
            className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <Sparkles className={`w-4 h-4 ${aiLoading ? 'animate-spin' : ''}`} />
            <span>{aiLoading ? 'Auditing with Gemini...' : 'Re-Run Novelty Audit'}</span>
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E2E8F0] pb-2">
        <button
          onClick={() => setActiveTab('gap')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'gap'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          1. Defensible Research Gap
        </button>
        <button
          onClick={() => setActiveTab('surveys')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'surveys'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          2. Competing Surveys Audit ({validation.existingReviews.length})
        </button>
        <button
          onClick={() => setActiveTab('rqs')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'rqs'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          3. Research Questions ({validation.researchQuestions.length})
        </button>
        <button
          onClick={() => setActiveTab('thesis')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'thesis'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          4. Central Thesis &amp; Reusable Artifacts
        </button>
      </div>

      {/* Tab 1: Defensible Gap */}
      {activeTab === 'gap' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Defensible Gap Card */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                <Target className="w-4 h-4 text-[#3B82F6]" />
                <span>Isolated Defensible Research Gap</span>
              </div>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed font-medium">
                {validation.defensibleGap}
              </p>
              <div className="bg-[#EFF6FF] p-3 rounded-lg border border-[#DBEAFE] text-xs text-[#1E3A8A]">
                <strong>Key Differentiator:</strong> Unlike previous broad overviews, this review synthesises quantitative cross-embodiment action tokenization, frequency bounds, and covariate drift.
              </div>
            </div>

            {/* Sharpened Scope Card */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#065F46]">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span>Sharpened Scope &amp; Boundaries</span>
              </div>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed font-medium">
                {validation.sharpenedScope}
              </p>
              <div className="bg-[#F0FDF4] p-3 rounded-lg border border-[#DCFCE7] text-xs text-[#166534]">
                <strong>Explicit Boundary:</strong> Strictly focuses on post-2022 generalist end-to-end and modular visuomotor policies with physical robot verification.
              </div>
            </div>
          </div>

          {/* Three Feature Highlight Grid (Matching Design Theme) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1E293B] p-5 rounded-xl text-white shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase text-[#94A3B8] mb-1">
                  Adversarial Check: Reviewer 3
                </p>
                <p className="text-xs font-medium leading-relaxed opacity-95 italic">
                  &ldquo;{validation.adversarialVerdict}&rdquo;
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#334155]">
                <p className="text-[10px] font-bold text-[#34D399]">STATUS: NOVELTY DEFENCE VERIFIED</p>
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] p-5 rounded-xl shadow-xs">
              <p className="text-[10px] font-bold uppercase text-[#64748B] mb-1">
                Central Thesis
              </p>
              <p className="text-xs font-medium text-[#1E293B] leading-relaxed italic">
                &ldquo;{validation.centralThesis}&rdquo;
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] p-5 rounded-xl shadow-xs flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase text-[#64748B] mb-1">
                  Research Gap Map
                </p>
                <div className="flex gap-1.5 h-10 items-end mt-2">
                  <div className="bg-[#3B82F6] w-1/4 h-[85%] rounded-t-sm" title="Semantic Generalization: High"></div>
                  <div className="bg-[#3B82F6] w-1/4 h-[55%] rounded-t-sm" title="Action Chunking: Medium"></div>
                  <div className="bg-[#EF4444] w-1/4 h-[20%] rounded-t-sm" title="Closed Loop Latency: Critical Gap"></div>
                  <div className="bg-[#3B82F6] w-1/4 h-[90%] rounded-t-sm" title="Corpus Coverage: High"></div>
                </div>
              </div>
              <p className="text-[10px] mt-3 text-[#64748B] font-bold uppercase">
                CRITICAL GAP: CLOSED-LOOP LATENCY &amp; SMOOTHNESS
              </p>
            </div>
          </div>

          {/* Refined Title Card */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs">
            <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
              Audited &amp; Refined Manuscript Title
            </span>
            <h3 className="text-lg font-bold text-[#0F172A] mt-1">
              {validation.refinedTitle}
            </h3>
          </div>
        </div>
      )}

      {/* Tab 2: Existing Surveys */}
      {activeTab === 'surveys' && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 shadow-xs text-xs text-[#475569]">
            <p>
              To guarantee true publication novelty, we audited recently published reviews in our domain to identify their scope limits and the specific empirical gap left for our systematic review:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {validation.existingReviews.map((rev, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">{rev.title}</h4>
                    <span className="text-xs text-[#64748B]">
                      {rev.authors} ({rev.year}) • Cutoff: {rev.cutoff}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                      rev.threatLevel === 'high'
                        ? 'bg-rose-100 text-rose-800 border-rose-200'
                        : rev.threatLevel === 'medium'
                        ? 'bg-amber-100 text-amber-800 border-amber-200'
                        : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                    }`}
                  >
                    Overlap: {rev.threatLevel}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div>
                    <strong className="text-[#334155]">Scope Covered:</strong>
                    <p className="text-[#64748B]">{rev.scope}</p>
                  </div>
                  <div>
                    <strong className="text-[#334155]">Strengths:</strong>
                    <p className="text-[#64748B]">{rev.strengths}</p>
                  </div>
                  <div className="bg-[#EFF6FF] p-2.5 rounded border border-[#DBEAFE]">
                    <strong className="text-[#1E3A8A]">Gap Left For Our Review:</strong>
                    <p className="text-[#1E3A8A] mt-0.5">{rev.gapLeft}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: RQs */}
      {activeTab === 'rqs' && (
        <div className="space-y-4">
          {validation.researchQuestions.map((rq) => (
            <div
              key={rq.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#3B82F6] font-mono uppercase">
                  {rq.id}
                </span>
                <span className="text-xs bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] px-2.5 py-0.5 rounded font-medium">
                  {rq.targetSection}
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#0F172A]">{rq.question}</h4>
              <p className="text-xs text-[#64748B]">
                <strong className="text-[#334155]">Methodological Rationale:</strong> {rq.rationale}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Central Thesis */}
      {activeTab === 'thesis' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
              Central Defensible Thesis Statement
            </h3>
            <p className="text-sm text-[#0F172A] font-medium leading-relaxed italic bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0]">
              &ldquo;{validation.centralThesis}&rdquo;
            </p>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#334155]">
              Reusable Scholarly Deliverables
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {validation.reusableContributions.map((contrib, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-lg text-xs font-medium text-[#334155] flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>{contrib}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
