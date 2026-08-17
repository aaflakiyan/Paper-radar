import React, { useState } from 'react';
import { SystematicReviewProject, CorpusItem } from '../types';
import {
  Search,
  CheckCircle2,
  FileCheck,
  Sparkles,
  Layers,
  ArrowDown,
  FileSpreadsheet,
} from 'lucide-react';

interface Phase2Props {
  project: SystematicReviewProject;
  onUpdateProject: (updated: SystematicReviewProject) => void;
  onRunAIPhase: (phase: string) => Promise<void>;
  aiLoading: boolean;
}

export const Phase2Corpus: React.FC<Phase2Props> = ({
  project,
  onUpdateProject,
  onRunAIPhase,
  aiLoading,
}) => {
  const { corpus } = project;
  const [activeTab, setActiveTab] = useState<'prisma' | 'queries' | 'items'>('prisma');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredItems = corpus.items.filter((item) => {
    if (filterType === 'all') return true;
    if (filterType === 'peer-reviewed') return item.isPeerReviewed;
    if (filterType === 'preprint') return !item.isPeerReviewed;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase tracking-wider mb-1">
            <Search className="w-4 h-4" />
            <span>Phase 2 — Corpus Construction &amp; PRISMA 2020 Protocol</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Systematic Literature Identification
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 italic">
            Multi-family boolean queries • Inclusion/Exclusion Audit • Primary Conference &amp; Journal Screening
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-white border border-[#E2E8F0] rounded-full text-xs font-semibold text-[#475569] shadow-xs">
            N={corpus.prisma.identification.toLocaleString()} Identified
          </span>
          <span className="px-3 py-1 bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] rounded-full text-xs font-bold shadow-xs">
            {corpus.prisma.included} Included Studies
          </span>
          <button
            onClick={() => onRunAIPhase('phase2_query_generation')}
            disabled={aiLoading}
            className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <Sparkles className={`w-4 h-4 ${aiLoading ? 'animate-spin' : ''}`} />
            <span>{aiLoading ? 'Synthesizing Queries...' : 'Generate New Query Families'}</span>
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E2E8F0] pb-2">
        <button
          onClick={() => setActiveTab('prisma')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'prisma'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          1. PRISMA 2020 Flow Diagram
        </button>
        <button
          onClick={() => setActiveTab('queries')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'queries'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          2. Systematic Query Families ({corpus.queryFamilies.length})
        </button>
        <button
          onClick={() => setActiveTab('items')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'items'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          3. Included Primary Studies ({corpus.items.length})
        </button>
      </div>

      {/* Tab 1: PRISMA Flow Diagram */}
      {activeTab === 'prisma' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Step 1: Identification */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs text-center space-y-2">
              <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
                1. Identification
              </span>
              <div className="text-2xl font-bold text-[#0F172A]">{corpus.prisma.identification}</div>
              <p className="text-xs text-[#64748B]">Records identified from databases &amp; preprint servers</p>
              <div className="text-[11px] bg-[#F8FAFC] border border-[#E2E8F0] p-2 rounded text-[#475569] mt-2">
                -{corpus.prisma.duplicatesRemoved} duplicates removed
              </div>
            </div>

            {/* Step 2: Screening */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs text-center space-y-2">
              <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
                2. Screening
              </span>
              <div className="text-2xl font-bold text-[#0F172A]">{corpus.prisma.screened}</div>
              <p className="text-xs text-[#64748B]">Title &amp; abstract screening</p>
              <div className="text-[11px] bg-rose-50 border border-rose-200 p-2 rounded text-rose-800 mt-2 font-medium">
                -{corpus.prisma.excluded} excluded based on criteria
              </div>
            </div>

            {/* Step 3: Eligibility */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs text-center space-y-2">
              <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
                3. Full-Text Eligibility
              </span>
              <div className="text-2xl font-bold text-[#0F172A]">{corpus.prisma.fullTextAssessed}</div>
              <p className="text-xs text-[#64748B]">Full-text reports retrieved and assessed</p>
              <div className="text-[11px] bg-amber-50 border border-amber-200 p-2 rounded text-amber-800 mt-2 font-medium">
                -{corpus.prisma.fullTextAssessed - corpus.prisma.included} non-eligible excluded
              </div>
            </div>

            {/* Step 4: Included */}
            <div className="bg-white border-2 border-[#10B981] rounded-xl p-5 shadow-xs text-center space-y-2 bg-[#F0FDF4]">
              <span className="text-[10px] font-bold text-[#047857] uppercase tracking-wider block">
                4. Final Corpus Included
              </span>
              <div className="text-2xl font-bold text-[#065F46]">{corpus.prisma.included}</div>
              <p className="text-xs text-[#065F46] font-medium">Included in systematic synthesis &amp; 25-col matrix</p>
              <div className="text-[11px] bg-white border border-[#A7F3D0] p-2 rounded text-[#047857] font-semibold">
                100% PRISMA 2020 Compliant
              </div>
            </div>
          </div>

          {/* Quantified Exclusion Breakdown */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
              Quantified Exclusion Audit (PRISMA Requirement)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {Object.entries(corpus.prisma.exclusionReasons).map(([reason, count], idx) => (
                <div
                  key={idx}
                  className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 rounded-lg flex items-center justify-between text-xs"
                >
                  <span className="text-[#334155] font-medium">{reason}</span>
                  <span className="bg-white border border-[#CBD5E1] text-[#0F172A] font-bold px-2 py-0.5 rounded ml-2">
                    N={count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Query Families */}
      {activeTab === 'queries' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs">
          <div className="p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#475569] uppercase tracking-wider">
              Systematic Boolean Query Families
            </h3>
            <span className="text-xs text-[#64748B]">IEEE Xplore, ACM DL, ArXiv, Web of Science</span>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {corpus.queryFamilies.map((qf, idx) => (
              <div key={idx} className="p-4 space-y-2 hover:bg-[#F8FAFC] transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1E3A8A] bg-[#EFF6FF] px-2.5 py-0.5 rounded border border-[#DBEAFE]">
                    Family {idx + 1}: {qf.family}
                  </span>
                  <span className="text-xs font-mono font-semibold text-[#64748B]">
                    {qf.hits} raw hits
                  </span>
                </div>
                <code className="text-xs bg-[#0F172A] text-[#93C5FD] p-3 rounded-lg block font-mono overflow-x-auto">
                  {qf.query}
                </code>
                <p className="text-xs text-[#64748B]">
                  <strong>Methodological Rationale:</strong> {qf.rationale}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Included Studies */}
      {activeTab === 'items' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 text-xs rounded font-semibold cursor-pointer ${
                  filterType === 'all'
                    ? 'bg-[#1E293B] text-white'
                    : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                All Studies ({corpus.items.length})
              </button>
              <button
                onClick={() => setFilterType('peer-reviewed')}
                className={`px-3 py-1 text-xs rounded font-semibold cursor-pointer ${
                  filterType === 'peer-reviewed'
                    ? 'bg-[#1E293B] text-white'
                    : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Peer-Reviewed Only
              </button>
              <button
                onClick={() => setFilterType('preprint')}
                className={`px-3 py-1 text-xs rounded font-semibold cursor-pointer ${
                  filterType === 'preprint'
                    ? 'bg-[#1E293B] text-white'
                    : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                Preprints Only
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-2 hover:border-[#3B82F6] transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-[#0F172A] leading-snug">{item.title}</h4>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded shrink-0 border ${
                      item.isPeerReviewed
                        ? 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]'
                        : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                    }`}
                  >
                    {item.isPeerReviewed ? 'Peer-Reviewed' : 'Preprint'}
                  </span>
                </div>

                <p className="text-xs text-[#64748B]">
                  {item.authors} ({item.year}) • <strong className="text-[#334155]">{item.venue}</strong>
                </p>

                <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#E2E8F0] text-xs text-[#334155]">
                  <strong className="text-[#0F172A] block mb-0.5">Primary Finding:</strong>
                  {item.primaryFinding}
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-[#64748B] border-t border-[#F1F5F9]">
                  <span className="font-mono">{item.doiOrArxiv}</span>
                  <span className="font-semibold text-[#0F172A]">Citations: {item.citationCount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
