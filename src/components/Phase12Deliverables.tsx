import React, { useState } from 'react';
import { SystematicReviewProject } from '../types';
import { exportEvidenceMatrixToCSV, downloadFile } from '../utils/helpers';
import {
  Award,
  Download,
  FileCode2,
  BookMarked,
  Table,
  CheckCircle2,
  Copy,
  Check,
  FileText,
  ShieldCheck,
} from 'lucide-react';

interface Phase12Props {
  project: SystematicReviewProject;
  onUpdateProject: (updated: SystematicReviewProject) => void;
}

export const Phase12Deliverables: React.FC<Phase12Props> = ({ project }) => {
  const [activeTab, setActiveTab] = useState<'manuscript' | 'latex' | 'bibtex' | 'agenda'>('manuscript');
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleDownloadLatex = () => {
    downloadFile(`${project.id}-manuscript.tex`, project.latexDoc, 'application/x-tex');
  };

  const handleDownloadBibtex = () => {
    downloadFile(`${project.id}-references.bib`, project.bibtex, 'text/plain');
  };

  const handleDownloadCSV = () => {
    const csv = exportEvidenceMatrixToCSV(project.evidenceMatrix);
    downloadFile(`${project.id}-evidence-matrix.csv`, csv, 'text/csv;charset=utf-8;');
  };

  const handleDownloadMarkdown = () => {
    const md = `# ${project.validation.refinedTitle}

## Abstract
${project.manuscript.abstract}

**Keywords:** ${project.manuscript.keywords.join(', ')}

---

${project.manuscript.sections.map((sec) => `## Section ${sec.number}: ${sec.title}\n\n${sec.content}`).join('\n\n')}

---

## Verified Research Agenda (2026–2030)
${project.researchAgenda.map((item, idx) => `${idx + 1}. ${item}`).join('\n')}
`;
    downloadFile(`${project.id}-manuscript.md`, md, 'text/markdown');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase tracking-wider mb-1">
            <Award className="w-4 h-4" />
            <span>Phase 12 — Final Scientific Audit &amp; Publication Deliverables</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Publication-Quality Manuscript &amp; Asset Suite
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 italic">
            Complete systematic review paper verified across all 12 phases • Ready for submission to <strong className="text-[#0F172A]">{project.targetVenue}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleDownloadLatex}
            className="inline-flex items-center gap-1.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>Download .tex</span>
          </button>
          <button
            onClick={handleDownloadBibtex}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-semibold px-3 py-2 rounded-lg border border-[#CBD5E1] shadow-xs transition-colors cursor-pointer"
          >
            <BookMarked className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Download .bib</span>
          </button>
          <button
            onClick={handleDownloadCSV}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-semibold px-3 py-2 rounded-lg border border-[#CBD5E1] shadow-xs transition-colors cursor-pointer"
          >
            <Table className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Download .csv</span>
          </button>
          <button
            onClick={handleDownloadMarkdown}
            className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs font-semibold px-3 py-2 rounded-lg border border-[#CBD5E1] shadow-xs transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#64748B]" />
            <span>Download .md</span>
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E2E8F0] pb-2">
        <button
          onClick={() => setActiveTab('manuscript')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'manuscript'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          1. Complete Formatted Manuscript
        </button>
        <button
          onClick={() => setActiveTab('latex')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'latex'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          2. IEEEtran LaTeX Source (.tex)
        </button>
        <button
          onClick={() => setActiveTab('bibtex')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'bibtex'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          3. Verified BibTeX (.bib)
        </button>
        <button
          onClick={() => setActiveTab('agenda')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'agenda'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          4. Falsifiable Research Agenda ({project.researchAgenda.length})
        </button>
      </div>

      {/* Tab 1: Formatted Manuscript */}
      {activeTab === 'manuscript' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 shadow-xs space-y-8 max-w-4xl mx-auto font-serif">
          {/* Header */}
          <div className="text-center space-y-3 border-b border-[#E2E8F0] pb-6 font-sans">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#3B82F6]">
              Systematic Review Paper
            </span>
            <h1 className="text-2xl font-bold text-[#0F172A] leading-tight">
              {project.validation.refinedTitle}
            </h1>
            <p className="text-xs text-[#64748B]">
              Target Submission: <strong className="text-[#0F172A]">{project.targetVenue}</strong> | Word Limit: ~{project.wordLimit} words
            </p>
          </div>

          {/* Abstract */}
          <div className="bg-[#F8FAFC] p-6 rounded-lg border border-[#E2E8F0] space-y-3">
            <h3 className="text-xs font-sans font-bold uppercase tracking-wider text-[#0F172A]">Abstract</h3>
            <p className="text-xs leading-relaxed text-[#1F2937] text-justify">
              {project.manuscript.abstract}
            </p>
            <div className="pt-2 font-sans text-xs text-[#64748B]">
              <strong className="text-[#0F172A]">Keywords:</strong> {project.manuscript.keywords.join(', ')}
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-8">
            {project.manuscript.sections.map((sec) => (
              <div key={sec.id} className="space-y-3">
                <h2 className="text-base font-bold text-[#0F172A] font-sans border-b border-[#E2E8F0] pb-1.5 flex items-center gap-2">
                  <span className="text-[#3B82F6]">{sec.number}.</span>
                  <span>{sec.title}</span>
                </h2>
                <div className="text-xs text-[#334155] leading-relaxed text-justify whitespace-pre-line space-y-3">
                  {sec.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: LaTeX Source */}
      {activeTab === 'latex' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs">
          <div className="p-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#1E3A8A]">manuscript.tex (IEEEtran format)</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(project.latexDoc, 'latex')}
                className="inline-flex items-center gap-1 text-xs bg-white hover:bg-[#F8FAFC] text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition-colors cursor-pointer"
              >
                {copiedType === 'latex' ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedType === 'latex' ? 'Copied!' : 'Copy LaTeX'}</span>
              </button>
              <button
                onClick={handleDownloadLatex}
                className="inline-flex items-center gap-1 text-xs bg-[#3B82F6] hover:bg-[#2563EB] text-white px-2.5 py-1 rounded shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>
          <pre className="p-4 bg-[#0F172A] text-slate-200 font-mono text-xs overflow-x-auto max-h-[600px] leading-relaxed">
            {project.latexDoc}
          </pre>
        </div>
      )}

      {/* Tab 3: BibTeX */}
      {activeTab === 'bibtex' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs">
          <div className="p-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#1E3A8A]">references.bib</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(project.bibtex, 'bibtex')}
                className="inline-flex items-center gap-1 text-xs bg-white hover:bg-[#F8FAFC] text-[#0F172A] px-2.5 py-1 rounded border border-[#CBD5E1] transition-colors cursor-pointer"
              >
                {copiedType === 'bibtex' ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedType === 'bibtex' ? 'Copied!' : 'Copy BibTeX'}</span>
              </button>
              <button
                onClick={handleDownloadBibtex}
                className="inline-flex items-center gap-1 text-xs bg-[#3B82F6] hover:bg-[#2563EB] text-white px-2.5 py-1 rounded shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>
          <pre className="p-4 bg-[#0F172A] text-[#93C5FD] font-mono text-xs overflow-x-auto max-h-[600px] leading-relaxed">
            {project.bibtex}
          </pre>
        </div>
      )}

      {/* Tab 4: Falsifiable Research Agenda */}
      {activeTab === 'agenda' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-[#065F46] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            <span>Falsifiable Research Agenda for 2026–2030</span>
          </div>

          <div className="space-y-3">
            {project.researchAgenda.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-[#F8FAFC] border border-[#E2E8F0] p-4 rounded-xl text-xs">
                <span className="w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1E3A8A] font-bold flex items-center justify-center shrink-0 text-xs border border-[#BFDBFE]">
                  {idx + 1}
                </span>
                <p className="text-[#1F2937] leading-relaxed pt-0.5 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
