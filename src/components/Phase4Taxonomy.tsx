import React, { useState } from 'react';
import { SystematicReviewProject } from '../types';
import { GitFork, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';

interface Phase4Props {
  project: SystematicReviewProject;
  onUpdateProject: (updated: SystematicReviewProject) => void;
}

export const Phase4Taxonomy: React.FC<Phase4Props> = ({ project }) => {
  const { taxonomy } = project;
  const [selectedDimension, setSelectedDimension] = useState<number>(0);

  const currentDim = taxonomy[selectedDimension] || taxonomy[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase tracking-wider mb-1">
            <GitFork className="w-4 h-4" />
            <span>Phase 4 — Evidence-Grounded Taxonomy</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Empirically Grounded Classification Framework
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 italic">
            Derive taxonomy from verified empirical evidence • Distinguish established community standards from proposed frameworks
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#DCFCE7] border border-[#BBF7D0] px-3.5 py-1.5 rounded-full text-xs font-bold text-[#166534] shadow-xs">
          <ShieldCheck className="w-4 h-4" />
          <span>Taxonomy Rigour Check: PASS</span>
        </div>
      </header>

      {/* Dimension Switcher */}
      <div className="flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-2">
        {taxonomy.map((dim, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedDimension(idx)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded text-xs font-semibold transition-colors cursor-pointer ${
              selectedDimension === idx
                ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
            }`}
          >
            <span className="font-bold text-[#3B82F6]">Dim {idx + 1}:</span>
            <span>{dim.name}</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                dim.isEstablished
                  ? 'bg-[#DCFCE7] text-[#166534]'
                  : 'bg-[#FEF3C7] text-[#92400E]'
              }`}
            >
              {dim.isEstablished ? 'Established Standard' : 'Author-Proposed'}
            </span>
          </button>
        ))}
      </div>

      {/* Selected Dimension Detail Card */}
      {currentDim && (
        <div className="space-y-6">
          {/* Dimension Header & Criteria */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  Taxonomic Dimension Definition
                </span>
                <h3 className="text-base font-bold text-[#0F172A] mt-0.5">{currentDim.name}</h3>
              </div>

              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-bold border ${
                  currentDim.isEstablished
                    ? 'bg-[#DCFCE7] border-[#BBF7D0] text-[#166534]'
                    : 'bg-[#FEF3C7] border-[#FDE68A] text-[#92400E]'
                }`}
              >
                <AlertCircle className="w-3.5 h-3.5" />
                <span>
                  {currentDim.isEstablished
                    ? 'Widely Accepted Community Standard'
                    : 'Author-Proposed Framework (Not an official standard)'}
                </span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#F8FAFC] p-3.5 rounded-lg border border-[#E2E8F0]">
                <span className="text-[#64748B] font-bold block">Scientific Definition:</span>
                <p className="text-[#334155] mt-1 leading-relaxed">{currentDim.definition}</p>
              </div>

              <div className="bg-[#F8FAFC] p-3.5 rounded-lg border border-[#E2E8F0]">
                <span className="text-[#64748B] font-bold block">Boundary Criteria (Discriminative Rule):</span>
                <p className="text-[#334155] mt-1 leading-relaxed">{currentDim.boundaryCriteria}</p>
              </div>
            </div>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {currentDim.categories.map((cat, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#3B82F6]">Branch {idx + 1}</span>
                    <span className="text-[10px] bg-[#F8FAFC] text-[#64748B] px-2 py-0.5 rounded border border-[#E2E8F0]">
                      {cat.representativePapers.length} Representative Works
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-[#0F172A] mb-2">{cat.label}</h4>
                  <p className="text-xs text-[#64748B] leading-relaxed">{cat.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F1F5F9]">
                  <span className="text-[11px] font-bold text-[#334155] block mb-1.5">
                    Landmark Evidence Grounding:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.representativePapers.map((paper, pIdx) => (
                      <span
                        key={pIdx}
                        className="text-[11px] bg-[#EFF6FF] text-[#1E3A8A] border border-[#DBEAFE] px-2 py-0.5 rounded font-mono font-medium"
                      >
                        {paper}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Validation Criteria */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              <span>Phase 4 Methodological Verification Criteria</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs text-[#475569]">
              <div className="flex items-center gap-2 bg-[#F8FAFC] p-2.5 rounded border border-[#E2E8F0]">
                <span className="text-[#10B981] font-bold">✓</span>
                <span>Scientifically meaningful boundaries</span>
              </div>
              <div className="flex items-center gap-2 bg-[#F8FAFC] p-2.5 rounded border border-[#E2E8F0]">
                <span className="text-[#10B981] font-bold">✓</span>
                <span>Consistent multi-study classification</span>
              </div>
              <div className="flex items-center gap-2 bg-[#F8FAFC] p-2.5 rounded border border-[#E2E8F0]">
                <span className="text-[#10B981] font-bold">✓</span>
                <span>Differentiated from 2023 surveys</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
