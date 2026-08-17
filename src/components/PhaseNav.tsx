import React from 'react';
import {
  ShieldAlert,
  Search,
  Table,
  GitFork,
  HelpCircle,
  LayoutTemplate,
  BarChart3,
  PenTool,
  CheckCircle,
  Users2,
  ListRestart,
  Award,
} from 'lucide-react';

export const PHASES = [
  {
    key: 'phase1',
    number: '01',
    label: 'Phase 1: Validate Paper Before Writing',
    shortLabel: 'Validation & Gap ID',
    icon: ShieldAlert,
  },
  {
    key: 'phase2',
    number: '02',
    label: 'Phase 2: Build Literature Corpus (PRISMA)',
    shortLabel: 'Corpus & PRISMA',
    icon: Search,
  },
  {
    key: 'phase3',
    number: '03',
    label: 'Phase 3: 25-Column Evidence Matrix',
    shortLabel: 'Evidence Matrix',
    icon: Table,
  },
  {
    key: 'phase4',
    number: '04',
    label: 'Phase 4: Derive Grounded Taxonomy',
    shortLabel: 'Grounded Taxonomy',
    icon: GitFork,
  },
  {
    key: 'phase5',
    number: '05',
    label: 'Phase 5: Deep Methodological Inquiry & Falsification',
    shortLabel: 'Deep Falsification',
    icon: HelpCircle,
  },
  {
    key: 'phase6',
    number: '06',
    label: 'Phase 6 & 7: Blueprint & Master Tables',
    shortLabel: 'Blueprint & Tables',
    icon: LayoutTemplate,
  },
  {
    key: 'phase8',
    number: '08',
    label: 'Phase 8 & 9: Scientific Writer & Style Auditor',
    shortLabel: 'Section Drafter & Auditor',
    icon: PenTool,
  },
  {
    key: 'phase10',
    number: '10',
    label: 'Phase 10 & 11: 4-Perspective Adversarial Review Panel',
    shortLabel: 'Adversarial Review & Matrix',
    icon: Users2,
  },
  {
    key: 'phase12',
    number: '12',
    label: 'Phase 12: Final Deliverables & LaTeX / BibTeX Export',
    shortLabel: 'Deliverables & LaTeX',
    icon: Award,
  },
];

interface PhaseNavProps {
  activePhase: string;
  onSelectPhase: (phase: string) => void;
}

export const PhaseNav: React.FC<PhaseNavProps> = ({ activePhase, onSelectPhase }) => {
  return (
    <div className="bg-white border-b border-[#E5E7EB] text-[#4B5563] sticky top-16 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-1.5 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-1.5 min-w-max">
            {PHASES.map((phase) => {
              const Icon = phase.icon;
              const isActive = activePhase === phase.key;

              return (
                <button
                  key={phase.key}
                  onClick={() => onSelectPhase(phase.key)}
                  className={`flex items-center gap-2 px-3 py-2 rounded text-xs transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#EFF6FF] text-[#1E3A8A] font-bold border-b-2 border-[#3B82F6]'
                      : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] font-medium'
                  }`}
                >
                  <span className={`text-[11px] font-bold ${isActive ? 'text-[#3B82F6]' : 'text-[#94A3B8]'}`}>
                    {phase.number}
                  </span>
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#3B82F6]' : 'text-[#64748B]'}`} />
                  <span>{phase.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
