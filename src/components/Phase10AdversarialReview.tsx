import React, { useState } from 'react';
import { SystematicReviewProject } from '../types';
import {
  Users2,
  ListRestart,
  CheckCircle2,
  Sparkles,
  FileCheck,
  Flame,
  ShieldCheck,
} from 'lucide-react';

interface Phase10Props {
  project: SystematicReviewProject;
  onUpdateProject: (updated: SystematicReviewProject) => void;
  onRunAIPhase: (phase: string, specificPrompt?: any) => Promise<void>;
  aiLoading: boolean;
}

export const Phase10AdversarialReview: React.FC<Phase10Props> = ({
  project,
  onUpdateProject,
  onRunAIPhase,
  aiLoading,
}) => {
  const { reviewReport } = project;
  const [activeTab, setActiveTab] = useState<'reviewers' | 'revisions'>('reviewers');

  const handleToggleRevision = (id: string) => {
    const updatedRevisions = reviewReport.revisions.map((rev) =>
      rev.id === id
        ? { ...rev, status: rev.status === 'resolved' ? ('pending' as const) : ('resolved' as const) }
        : rev
    );

    onUpdateProject({
      ...project,
      reviewReport: {
        ...project.reviewReport,
        revisions: updatedRevisions,
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase tracking-wider mb-1">
            <Users2 className="w-4 h-4" />
            <span>Phase 10 &amp; 11 — 4-Perspective Adversarial Journal Review Panel</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Hostile Journal Peer Review &amp; Revision Matrix
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 italic">
            4 Independent Reviewers • FATAL / MAJOR / MINOR flaw classification • Systematic evidence-first resolutions
          </p>
        </div>

        <button
          onClick={() => onRunAIPhase('phase10_adversarial_review')}
          disabled={aiLoading}
          className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          <Sparkles className={`w-4 h-4 ${aiLoading ? 'animate-spin' : ''}`} />
          <span>{aiLoading ? 'Auditing with 4 Reviewers...' : 'Run 4-Agent Adversarial Review'}</span>
        </button>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E2E8F0] pb-2">
        <button
          onClick={() => setActiveTab('reviewers')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'reviewers'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          1. Four Independent Reviewer Reports
        </button>
        <button
          onClick={() => setActiveTab('revisions')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'revisions'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          2. Systematic Revision Priority Matrix ({reviewReport.revisions.length})
        </button>
      </div>

      {/* Tab 1: Four Reviewers */}
      {activeTab === 'reviewers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Reviewer 1: Domain Expert */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A] flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-[#3B82F6]" />
                <span>Reviewer 1 — Domain Expert</span>
              </span>
              <span className="text-xs font-bold bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] px-2 py-0.5 rounded">
                Score: {reviewReport.reviewer1Domain.score}
              </span>
            </div>

            <p className="text-xs text-[#334155] font-medium bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
              {reviewReport.reviewer1Domain.summary}
            </p>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-[#64748B] font-bold block">Technical Critique:</span>
                <p className="text-[#0F172A] mt-0.5">{reviewReport.reviewer1Domain.technicalCritique}</p>
              </div>
              <div className="pt-2 border-t border-[#F1F5F9]">
                <span className="text-amber-800 font-bold block">Missing Landmark Recommendations:</span>
                <ul className="list-disc list-inside text-[#64748B] mt-1">
                  {reviewReport.reviewer1Domain.missingLandmarks.map((lm, idx) => (
                    <li key={idx}>{lm}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Reviewer 2: Methodologist */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#065F46] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                <span>Reviewer 2 — Methodologist</span>
              </span>
              <span className="text-xs font-bold bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] px-2 py-0.5 rounded">
                Score: {reviewReport.reviewer2Methodology.score}
              </span>
            </div>

            <p className="text-xs text-[#334155] font-medium bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
              {reviewReport.reviewer2Methodology.summary}
            </p>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-[#64748B] font-bold block">PRISMA Adherence:</span>
                <p className="text-[#0F172A] mt-0.5">{reviewReport.reviewer2Methodology.prismaAdherence}</p>
              </div>
              <div>
                <span className="text-[#64748B] font-bold block">Search Bias &amp; Reproducibility:</span>
                <p className="text-[#0F172A] mt-0.5">{reviewReport.reviewer2Methodology.searchBias}</p>
              </div>
            </div>
          </div>

          {/* Reviewer 3: Hostile Reviewer (Theme Dark Accent Card) */}
          <div className="bg-[#1E293B] border border-[#334155] rounded-xl p-5 shadow-md space-y-3 text-white">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F87171] flex items-center gap-1.5">
                <Flame className="w-4 h-4" />
                <span>Reviewer 3 — Hostile Journal Reviewer</span>
              </span>
              <span className="text-xs font-bold bg-[#451A03] text-[#FDE68A] border border-[#B45309] px-2 py-0.5 rounded">
                Decision: {reviewReport.reviewer3Hostile.recommendation}
              </span>
            </div>

            <p className="text-xs text-slate-200 font-medium bg-[#0F172A] p-3 rounded-lg border border-[#334155] italic opacity-95">
              &ldquo;{reviewReport.reviewer3Hostile.summary}&rdquo;
            </p>

            <div className="space-y-2 text-xs">
              {reviewReport.reviewer3Hostile.fatalPoints.length > 0 && (
                <div className="bg-rose-950/70 border border-rose-800 p-2.5 rounded">
                  <span className="text-rose-400 font-bold block mb-1">FATAL FLAWS:</span>
                  <ul className="list-disc list-inside text-rose-200">
                    {reviewReport.reviewer3Hostile.fatalPoints.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-amber-950/60 border border-amber-800 p-2.5 rounded">
                <span className="text-amber-300 font-bold block mb-1">MAJOR ISSUES:</span>
                <ul className="list-disc list-inside text-amber-100">
                  {reviewReport.reviewer3Hostile.majorPoints.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0F172A] p-2.5 rounded border border-[#334155]">
                <span className="text-[#94A3B8] font-bold block mb-1">MINOR SUGGESTIONS:</span>
                <ul className="list-disc list-inside text-slate-300">
                  {reviewReport.reviewer3Hostile.minorPoints.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Reviewer 4: Citation & Factual Auditor */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A] flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-[#3B82F6]" />
                <span>Reviewer 4 — Citation &amp; Factual Auditor</span>
              </span>
              <span className="text-xs font-bold bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] px-2 py-0.5 rounded">
                {reviewReport.reviewer4Auditor.accuracyScore}
              </span>
            </div>

            <p className="text-xs text-[#334155] font-medium bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
              {reviewReport.reviewer4Auditor.summary}
            </p>

            <div className="space-y-2 text-xs overflow-y-auto max-h-56">
              <span className="text-[#64748B] font-bold block">Primary Source Verification Trail:</span>
              {reviewReport.reviewer4Auditor.citationVerifications.map((v, idx) => (
                <div key={idx} className="bg-[#F8FAFC] p-2.5 rounded border border-[#E2E8F0]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#0F172A] font-medium">&ldquo;{v.claim}&rdquo;</span>
                    <span className="text-[10px] bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] px-1.5 py-0.5 rounded font-bold">
                      {v.status}
                    </span>
                  </div>
                  <span className="text-[#3B82F6] text-[11px] block mt-1">Source: {v.citation}</span>
                  <span className="text-[#64748B] text-[11px] block">{v.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Revision Matrix */}
      {activeTab === 'revisions' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs">
          <div className="p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#475569] uppercase tracking-wide flex items-center gap-2">
              <ListRestart className="w-4 h-4 text-[#3B82F6]" />
              <span>Phase 11 Systematic Revision &amp; Resolution Matrix</span>
            </h3>
            <span className="text-xs text-[#64748B]">Classify: Valid, Partly Valid, Unsupported, Conflicting</span>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {reviewReport.revisions.map((rev) => (
              <div key={rev.id} className="p-4 hover:bg-[#F8FAFC] transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs px-2 py-0.5 rounded font-bold border ${
                          rev.category === 'FATAL'
                            ? 'bg-rose-100 text-rose-800 border-rose-200'
                            : rev.category === 'MAJOR'
                            ? 'bg-amber-100 text-amber-800 border-amber-200'
                            : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                        }`}
                      >
                        {rev.category}
                      </span>
                      <span className="text-xs text-[#64748B]">from {rev.reviewer}</span>
                      <span className="text-xs bg-[#EFF6FF] text-[#1E3A8A] border border-[#DBEAFE] px-2 py-0.5 rounded font-semibold">
                        Classification: {rev.classification}
                      </span>
                    </div>

                    <p className="text-xs text-[#0F172A] font-medium mt-1">&ldquo;{rev.comment}&rdquo;</p>
                    <p className="text-xs text-[#166534] bg-[#F0FDF4] p-2.5 rounded border border-[#DCFCE7] mt-1 font-medium">
                      <strong>Resolution Action Taken:</strong> {rev.resolutionAction}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <button
                      onClick={() => handleToggleRevision(rev.id)}
                      className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded font-semibold transition-colors cursor-pointer ${
                        rev.status === 'resolved'
                          ? 'bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]'
                          : 'bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{rev.status === 'resolved' ? 'Resolved ✓' : 'Pending Action'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
