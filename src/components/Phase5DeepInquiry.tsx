import React, { useState } from 'react';
import { SystematicReviewProject } from '../types';
import { HelpCircle, AlertTriangle, Scale, Flame, Sparkles, CheckCircle2 } from 'lucide-react';

interface Phase5Props {
  project: SystematicReviewProject;
  onUpdateProject: (updated: SystematicReviewProject) => void;
  onRunAIPhase: (phase: string) => Promise<void>;
  aiLoading: boolean;
}

export const Phase5DeepInquiry: React.FC<Phase5Props> = ({
  project,
  onUpdateProject,
  onRunAIPhase,
  aiLoading,
}) => {
  const { deepInquiry } = project;
  const [activeTab, setActiveTab] = useState<'assumptions' | 'claimed' | 'benchmarks' | 'disagreements' | 'falsification'>('assumptions');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase tracking-wider mb-1">
            <HelpCircle className="w-4 h-4" />
            <span>Phase 5 — Deep Critical Inquiry &amp; Falsification Analysis</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Critical Boundary &amp; Falsification Probing
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 italic">
            Probe fragile assumptions • Uncover benchmark dataset leakage • Establish explicit empirical falsification criteria
          </p>
        </div>

        <button
          onClick={() => onRunAIPhase('phase5_inquiry')}
          disabled={aiLoading}
          className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          <Sparkles className={`w-4 h-4 ${aiLoading ? 'animate-spin' : ''}`} />
          <span>{aiLoading ? 'Synthesizing with Gemini...' : 'Run Falsification Analysis'}</span>
        </button>
      </header>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-2">
        <button
          onClick={() => setActiveTab('assumptions')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'assumptions'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          1. Fragile Assumptions ({deepInquiry.assumptions.length})
        </button>
        <button
          onClick={() => setActiveTab('claimed')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'claimed'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          2. Claimed vs Demonstrated Audit ({deepInquiry.demonstratedVsClaimed.length})
        </button>
        <button
          onClick={() => setActiveTab('benchmarks')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'benchmarks'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          3. Benchmark Vulnerabilities &amp; Leakage ({deepInquiry.benchmarkVulnerabilities.length})
        </button>
        <button
          onClick={() => setActiveTab('disagreements')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'disagreements'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          4. Literature Disagreements &amp; Synthesis ({deepInquiry.disagreements.length})
        </button>
        <button
          onClick={() => setActiveTab('falsification')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'falsification'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          5. Falsification Criteria ({deepInquiry.falsificationCriteria.length})
        </button>
      </div>

      {/* 1. Assumptions */}
      {activeTab === 'assumptions' && (
        <div className="space-y-4">
          {deepInquiry.assumptions.map((item, idx) => (
            <div key={idx} className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex items-start justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B45309] flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Foundational Assumption {idx + 1}</span>
                </span>
                <div className="flex gap-1.5">
                  {item.affectedMethods.map((m, mIdx) => (
                    <span key={mIdx} className="text-[11px] bg-[#F8FAFC] text-[#475569] px-2 py-0.5 rounded border border-[#E2E8F0]">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <h4 className="text-sm font-bold text-[#0F172A]">{item.assumption}</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2 border-t border-[#F1F5F9]">
                <div className="bg-[#FEF2F2] border border-[#FECACA] p-3 rounded-lg text-rose-950">
                  <span className="font-bold block text-rose-800">Vulnerable Condition (When it fails):</span>
                  <p className="mt-1">{item.vulnerableCondition}</p>
                </div>
                <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-3 rounded-lg text-[#1E3A8A]">
                  <span className="font-bold block">Empirical Literature Evidence:</span>
                  <p className="mt-1">{item.empiricalEvidence}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. Claimed vs Demonstrated */}
      {activeTab === 'claimed' && (
        <div className="space-y-4">
          {deepInquiry.demonstratedVsClaimed.map((item, idx) => (
            <div key={idx} className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-bold text-[#0F172A] text-sm">{item.paper}</span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold border ${
                    item.discrepancyVerdict === 'Fully Supported'
                      ? 'bg-[#DCFCE7] border-[#BBF7D0] text-[#166534]'
                      : item.discrepancyVerdict === 'Partially Supported'
                      ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#92400E]'
                      : 'bg-[#FEE2E2] border-[#FECACA] text-[#991B1B]'
                  }`}
                >
                  Verdict: {item.discrepancyVerdict}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0]">
                  <span className="text-[#64748B] font-bold block">Authors&apos; Headline Claim:</span>
                  <p className="text-[#0F172A] mt-1">{item.claim}</p>
                </div>
                <div className="bg-[#F0FDF4] p-3 rounded-lg border border-[#BBF7D0]">
                  <span className="text-[#166534] font-bold block">Actually Demonstrated Evidence:</span>
                  <p className="text-[#166534] mt-1 font-medium">{item.demonstratedEvidence}</p>
                </div>
              </div>

              <div className="text-xs bg-[#EFF6FF] p-3 rounded-lg border border-[#DBEAFE] text-[#1E3A8A]">
                <strong className="block mb-0.5">Methodological Synthesis Analysis:</strong>
                <p>{item.analysis}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Benchmarks */}
      {activeTab === 'benchmarks' && (
        <div className="space-y-4">
          {deepInquiry.benchmarkVulnerabilities.map((item, idx) => (
            <div key={idx} className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-[#0F172A]">{item.benchmark}</h4>
                <span className="text-xs text-[#64748B] bg-[#F8FAFC] px-2.5 py-0.5 rounded border border-[#E2E8F0]">
                  Claimed Scope: {item.claimedCapability}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#FEF2F2] border border-[#FECACA] p-3 rounded-lg text-rose-950">
                  <span className="font-bold block text-rose-800">Evaluation Blind Spot / Dataset Leakage:</span>
                  <p className="mt-1">{item.blindSpotOrLeakage}</p>
                </div>
                <div className="bg-[#F0FDF4] border border-[#BBF7D0] p-3 rounded-lg text-[#166534]">
                  <span className="font-bold block">Recommended Empirical Stress-Test:</span>
                  <p className="mt-1 font-medium">{item.suggestedStressTest}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. Disagreements */}
      {activeTab === 'disagreements' && (
        <div className="space-y-4">
          {deepInquiry.disagreements.map((item, idx) => (
            <div key={idx} className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1E3A8A] uppercase tracking-wider">
                <Scale className="w-4 h-4 text-[#3B82F6]" />
                <span>Core Literature Disagreement: {item.topic}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0] space-y-2">
                  <span className="font-bold text-[#1E3A8A] block">Perspective A</span>
                  <p className="text-[#334155]">{item.sideA.view}</p>
                  <p className="text-[#64748B] text-[11px]">
                    <strong>Advocates:</strong> {item.sideA.supporters.join(', ')}
                  </p>
                  <p className="text-[#475569] text-[11px] bg-white p-2 rounded border border-[#E2E8F0]">
                    <strong>Evidence:</strong> {item.sideA.evidenceBase}
                  </p>
                </div>

                <div className="bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0] space-y-2">
                  <span className="font-bold text-[#166534] block">Perspective B</span>
                  <p className="text-[#334155]">{item.sideB.view}</p>
                  <p className="text-[#64748B] text-[11px]">
                    <strong>Advocates:</strong> {item.sideB.supporters.join(', ')}
                  </p>
                  <p className="text-[#475569] text-[11px] bg-white p-2 rounded border border-[#E2E8F0]">
                    <strong>Evidence:</strong> {item.sideB.evidenceBase}
                  </p>
                </div>
              </div>

              <div className="bg-[#EFF6FF] border border-[#BFDBFE] p-3.5 rounded-lg text-xs text-[#1E3A8A]">
                <strong className="block mb-1">Our Evidence Synthesis Verdict:</strong>
                <p className="leading-relaxed">{item.synthesisVerdict}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. Falsification */}
      {activeTab === 'falsification' && (
        <div className="space-y-4">
          {deepInquiry.falsificationCriteria.map((item, idx) => (
            <div key={idx} className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Falsification Criterion {idx + 1}</span>
                </span>
                <span className="text-xs bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] px-2.5 py-0.5 rounded font-bold">
                  Fragility: {item.currentFragilityLevel}
                </span>
              </div>

              <div>
                <span className="text-xs text-[#64748B] block font-medium">Underlying Theoretical Premise:</span>
                <p className="text-sm font-bold text-[#0F172A] mt-0.5">{item.premise}</p>
              </div>

              <div className="bg-[#F8FAFC] p-3.5 rounded-lg border border-[#E2E8F0] text-xs">
                <span className="text-[#166534] font-bold block mb-1">What Experimental Evidence Would Falsify It:</span>
                <p className="text-[#334155] leading-relaxed">{item.falsifyingExperiment}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
