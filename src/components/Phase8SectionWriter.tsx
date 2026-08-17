import React, { useState } from 'react';
import { SystematicReviewProject, ManuscriptSection } from '../types';
import { auditManuscriptStyle } from '../utils/helpers';
import {
  PenTool,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  Edit3,
} from 'lucide-react';

interface Phase8Props {
  project: SystematicReviewProject;
  onUpdateProject: (updated: SystematicReviewProject) => void;
  onRunAIPhase: (phase: string, specificPrompt?: any) => Promise<void>;
  aiLoading: boolean;
}

export const Phase8SectionWriter: React.FC<Phase8Props> = ({
  project,
  onUpdateProject,
  onRunAIPhase,
  aiLoading,
}) => {
  const { manuscript } = project;
  const [selectedSectionId, setSelectedSectionId] = useState<string>(manuscript.sections[0]?.id || '');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editContent, setEditContent] = useState<string>('');

  const currentSection =
    manuscript.sections.find((s) => s.id === selectedSectionId) || manuscript.sections[0];

  const handleSelectSection = (sec: ManuscriptSection) => {
    setSelectedSectionId(sec.id);
    setEditContent(sec.content);
    setIsEditing(false);
  };

  const handleSaveEdit = () => {
    if (!currentSection) return;
    const styleReport = auditManuscriptStyle(editContent);
    const updatedSections = manuscript.sections.map((s) =>
      s.id === currentSection.id
        ? {
            ...s,
            content: editContent,
            currentWordCount: styleReport.wordCount,
            bannedWordsFound: styleReport.bannedWordsFound,
          }
        : s
    );

    onUpdateProject({
      ...project,
      manuscript: {
        ...project.manuscript,
        sections: updatedSections,
      },
    });
    setIsEditing(false);
  };

  const styleReport = currentSection ? auditManuscriptStyle(isEditing ? editContent : currentSection.content) : null;

  const handleDraftWithAI = () => {
    if (!currentSection) return;
    onRunAIPhase('phase8_draft_section', {
      sectionTitle: currentSection.title,
      sectionRQ: currentSection.researchQuestion,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase tracking-wider mb-1">
            <PenTool className="w-4 h-4" />
            <span>Phase 8 &amp; 9 — Scientific Writer &amp; Zero-Slop Auditor</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Section-by-Section Evidence Synthesis
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 italic">
            Natural academic British English • Real-time AI buzzword auditor (*delve, tapestry, pivotal, seamless*) • Evidence first
          </p>
        </div>

        <button
          onClick={handleDraftWithAI}
          disabled={aiLoading}
          className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          <Sparkles className={`w-4 h-4 ${aiLoading ? 'animate-spin' : ''}`} />
          <span>{aiLoading ? 'Synthesizing with Gemini...' : 'Synthesize Section with AI'}</span>
        </button>
      </header>

      {/* Main Grid: Section Selector + Editor/Auditor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Section List */}
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] px-1 mb-2">
            Manuscript Sections ({manuscript.sections.length})
          </div>

          {manuscript.sections.map((sec) => {
            const isSelected = sec.id === currentSection?.id;
            const secReport = auditManuscriptStyle(sec.content);

            return (
              <button
                key={sec.id}
                onClick={() => handleSelectSection(sec)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#3B82F6] shadow-sm ring-1 ring-[#3B82F6]'
                    : 'bg-white border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#64748B]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3B82F6]">Section {sec.number}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                      secReport.totalViolations === 0
                        ? 'bg-[#DCFCE7] text-[#166534]'
                        : 'bg-[#FEE2E2] text-[#991B1B]'
                    }`}
                  >
                    {secReport.totalViolations === 0 ? 'Style: Clean' : `${secReport.totalViolations} Alerts`}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-[#0F172A] mt-1 line-clamp-1">{sec.title}</h4>
                <div className="mt-2 flex items-center justify-between text-[11px] text-[#64748B]">
                  <span>{sec.currentWordCount} words</span>
                  <span className="text-[#94A3B8]">Target: {sec.targetWordCount}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Section Content & Live Auditor */}
        <div className="lg:col-span-8 space-y-4">
          {currentSection && (
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs space-y-4">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                <div>
                  <span className="text-xs font-bold text-[#3B82F6] uppercase tracking-wider">
                    Section {currentSection.number}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A]">{currentSection.title}</h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    <strong className="text-[#334155]">RQ Addressed:</strong> {currentSection.researchQuestion}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <button
                      onClick={handleSaveEdit}
                      className="bg-[#10B981] hover:bg-[#059669] text-white text-xs font-semibold px-3 py-1.5 rounded shadow-sm transition-colors cursor-pointer"
                    >
                      Save Changes
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setEditContent(currentSection.content);
                        setIsEditing(true);
                      }}
                      className="inline-flex items-center gap-1 bg-[#F8FAFC] hover:bg-[#E2E8F0] text-[#0F172A] text-xs font-semibold px-3 py-1.5 rounded border border-[#CBD5E1] transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#3B82F6]" />
                      <span>Edit Section</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Style Auditor Status Widget */}
              {styleReport && (
                <div
                  className={`p-3.5 rounded-lg border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    styleReport.totalViolations === 0
                      ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]'
                      : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {styleReport.totalViolations === 0 ? (
                      <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-[#EF4444] shrink-0" />
                    )}
                    <div>
                      <strong>Phase 9 Style Audit:</strong>{' '}
                      {styleReport.totalViolations === 0
                        ? 'Zero banned buzzwords detected. Clean academic British prose.'
                        : `Detected ${styleReport.totalViolations} forbidden AI buzzword cliché(s): ${styleReport.bannedWordsFound.join(', ')}`}
                    </div>
                  </div>

                  <span className="font-bold text-[#0F172A] text-xs shrink-0">
                    Precision Score: {styleReport.readabilityScore}/100
                  </span>
                </div>
              )}

              {/* Editor or Viewer */}
              {isEditing ? (
                <div className="space-y-2">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    rows={16}
                    className="w-full bg-[#F8FAFC] text-[#0F172A] font-serif text-sm p-4 rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-1 focus:ring-[#3B82F6] leading-relaxed"
                  />
                  <div className="flex justify-between items-center text-xs text-[#64748B]">
                    <span>Banned words: delve, tapestry, pivotal, transformative, seamless, etc.</span>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="text-[#64748B] hover:text-[#0F172A] underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-[#F8FAFC] p-5 rounded-lg border border-[#E2E8F0] font-serif text-sm text-[#1F2937] leading-relaxed whitespace-pre-line space-y-4">
                  {currentSection.content}
                </div>
              )}

              {/* Evidence Grounding Footer */}
              <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#64748B] font-semibold">Primary Evidence Grounding:</span>
                <div className="flex flex-wrap gap-1.5">
                  {currentSection.evidenceReferences.map((ref, idx) => (
                    <span
                      key={idx}
                      className="bg-white text-[#1E3A8A] border border-[#CBD5E1] px-2 py-0.5 rounded text-[11px] font-mono font-semibold"
                    >
                      {ref}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
