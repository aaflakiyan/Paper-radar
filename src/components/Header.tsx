import React from 'react';
import { SystematicReviewProject } from '../types';
import { Sparkles, BookOpen, Download, Plus, Compass, FileText } from 'lucide-react';

interface HeaderProps {
  activeProject: SystematicReviewProject;
  projects: SystematicReviewProject[];
  onSelectProject: (proj: SystematicReviewProject) => void;
  onOpenNewProject: () => void;
  onOpenTopicDiscovery: () => void;
  onGenerateFullPaper: () => void;
  aiStatus: 'checking' | 'connected' | 'offline';
  onExportBundle: () => void;
  isGenerating?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeProject,
  projects,
  onSelectProject,
  onOpenNewProject,
  onOpenTopicDiscovery,
  onGenerateFullPaper,
  aiStatus,
  onExportBundle,
  isGenerating = false,
}) => {
  return (
    <nav className="h-16 bg-[#1E293B] flex items-center justify-between px-4 sm:px-6 border-b border-[#334155] shrink-0 sticky top-0 z-40 shadow-sm">
      {/* Brand & Project Selector */}
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="bg-[#3B82F6] p-2 rounded-lg shadow-sm text-white flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-white font-bold text-sm sm:text-base tracking-tight flex items-center gap-2">
            <span>SRM-Director</span>
            <span className="text-[#94A3B8] font-normal text-xs hidden md:inline">
              | Systematic Review & Journal Paper Suite
            </span>
          </h1>
          <p className="text-[11px] text-[#94A3B8] truncate max-w-[200px] sm:max-w-xs md:max-w-md">
            {activeProject.topic}
          </p>
        </div>

        {/* Project Selector Dropdown */}
        <div className="hidden lg:flex items-center gap-2 ml-2 pl-3 border-l border-[#334155]">
          <select
            value={activeProject.id}
            onChange={(e) => {
              const selected = projects.find((p) => p.id === e.target.value);
              if (selected) onSelectProject(selected);
            }}
            className="bg-[#0F172A] border border-[#334155] text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#3B82F6] max-w-[180px] truncate"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.topic}
              </option>
            ))}
          </select>

          <button
            onClick={onOpenNewProject}
            className="inline-flex items-center gap-1 text-xs bg-[#334155] hover:bg-[#475569] text-slate-200 hover:text-white px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
            title="Create a new systematic review topic"
          >
            <Plus className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Custom Topic</span>
          </button>
        </div>
      </div>

      {/* Center/Right Action Buttons */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Interactive Topic & Trend Radar CTA Button */}
        <button
          onClick={onOpenTopicDiscovery}
          className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all border border-[#60A5FA]/40 cursor-pointer animate-pulse hover:animate-none"
        >
          <Compass className="w-4 h-4 text-[#93C5FD]" />
          <span className="hidden sm:inline">Topic & Trend Radar</span>
          <span className="sm:hidden">Trends</span>
        </button>

        {/* 1-Click Generate Full Paper Button */}
        <button
          onClick={onGenerateFullPaper}
          disabled={isGenerating}
          className="bg-[#0F172A] hover:bg-[#1E293B] text-[#93C5FD] hover:text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-[#3B82F6]/50 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
          title="Generate complete end-to-end manuscript with LaTeX, Abstract, Evidence Matrix, and Adversarial Reviews"
        >
          <FileText className="w-4 h-4 text-[#3B82F6]" />
          <span className="hidden md:inline">{isGenerating ? 'Synthesizing...' : 'Generate Full Paper'}</span>
          <span className="md:hidden">Paper</span>
        </button>

        {/* AI Status Badge */}
        <div
          className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
            aiStatus === 'connected'
              ? 'bg-[#1E3A8A]/50 border-[#3B82F6]/60 text-[#93C5FD]'
              : 'bg-[#451A03]/60 border-[#B45309]/60 text-[#FDE68A]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
          <span>{aiStatus === 'connected' ? 'Gemini 3.7 Online' : 'Analytical Mode'}</span>
        </div>

        {/* Export Button */}
        <button
          onClick={onExportBundle}
          className="bg-[#3B82F6] hover:bg-[#2563EB] text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Export Bundle</span>
        </button>
      </div>
    </nav>
  );
};

