import React, { useState } from 'react';
import { SystematicReviewProject } from '../types';
import { LayoutTemplate, BarChart3, Clock, CheckCircle2 } from 'lucide-react';

interface Phase6Props {
  project: SystematicReviewProject;
  onUpdateProject: (updated: SystematicReviewProject) => void;
}

export const Phase6BlueprintTables: React.FC<Phase6Props> = ({ project }) => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'architecture' | 'timeline'>('comparison');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase tracking-wider mb-1">
            <LayoutTemplate className="w-4 h-4" />
            <span>Phase 6 &amp; 7 — Paper Blueprint &amp; Master Comparison Matrix</span>
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">
            Structural Blueprint &amp; Cross-Paradigm Matrix
          </h2>
          <p className="text-sm text-[#64748B] mt-0.5 italic">
            Architectural comparison tables • Standardised argument flows • Field evolution milestones
          </p>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E2E8F0] pb-2">
        <button
          onClick={() => setActiveTab('comparison')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'comparison'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          1. Master Method Family Comparison Table
        </button>
        <button
          onClick={() => setActiveTab('architecture')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'architecture'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          2. Argument Flow Architecture
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-3.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'timeline'
              ? 'bg-[#EFF6FF] text-[#1E3A8A] border-b-2 border-[#3B82F6]'
              : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC]'
          }`}
        >
          3. Field Evolution Timeline (2022–2026)
        </button>
      </div>

      {/* Tab 1: Master Comparison Table */}
      {activeTab === 'comparison' && (
        <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs">
          <div className="p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#475569] uppercase tracking-wide">
              Master Cross-Paradigm Analytical Comparison Table
            </h3>
            <span className="text-xs text-[#64748B] font-mono">Table 1 in Manuscript</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#334155]">
              <thead className="bg-white border-b-2 border-[#F1F5F9] text-[#94A3B8] uppercase font-bold text-[11px]">
                <tr>
                  <th className="p-4">Architectural Paradigm</th>
                  <th className="p-4">Representative Systems</th>
                  <th className="p-4">Control Frequency</th>
                  <th className="p-4">Action Topology</th>
                  <th className="p-4">Semantic Zero-Shot</th>
                  <th className="p-4">Contact Smoothness</th>
                  <th className="p-4">Primary Failure Mode</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                <tr className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="p-4 font-bold text-[#1E3A8A]">Autoregressive Discrete VLAs</td>
                  <td className="p-4 font-mono text-[11px] text-[#475569]">RT-1, RT-2, OpenVLA, RoboCat</td>
                  <td className="p-4 font-bold text-amber-700">1–6 Hz (Low)</td>
                  <td className="p-4">256 Categorical Bins (Loss of Euclidean continuity)</td>
                  <td className="p-4 font-bold text-[#166534]">High (60–75%)</td>
                  <td className="p-4 text-amber-700">Jitter-prone (Step Discretization)</td>
                  <td className="p-4 text-rose-700 font-medium">Compounding drift &amp; cloud latency</td>
                </tr>

                <tr className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="p-4 font-bold text-[#166534]">Continuous Diffusion Action Chunking</td>
                  <td className="p-4 font-mono text-[11px] text-[#475569]">Diffusion Policy, Octo, ACT, DP3</td>
                  <td className="p-4 font-bold text-[#166534]">15–50 Hz (High)</td>
                  <td className="p-4">Continuous Multi-Step Horizon (H=4–16)</td>
                  <td className="p-4 text-amber-700">Moderate (Task-conditioned)</td>
                  <td className="p-4 font-bold text-[#166534]">High (68% jerk reduction)</td>
                  <td className="p-4 text-rose-700 font-medium">Requires language grounding frontend</td>
                </tr>

                <tr className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="p-4 font-bold text-[#0F172A]">Hierarchical Decoupled VLMs</td>
                  <td className="p-4 font-mono text-[11px] text-[#475569]">PaLM-E, SayCan, Eureka, VoxPoser</td>
                  <td className="p-4 text-[#64748B]">0.2–1 Hz (High-level)</td>
                  <td className="p-4">3D Affordance Maps / Code Rewards</td>
                  <td className="p-4 font-bold text-[#166534]">Very High (Web-scale)</td>
                  <td className="p-4 text-[#475569]">Delegated to low-level PID/MPC</td>
                  <td className="p-4 text-rose-700 font-medium">Perceptual-action misalignment cascade</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Tab 2: Argument Flow Architecture */}
      {activeTab === 'architecture' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs space-y-6">
          <div>
            <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-1">
              Phase 6 Standardised Argument Flow Structure
            </h3>
            <p className="text-xs text-[#64748B]">
              Every section must rigorously follow the analytical synthesis chain:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
            {[
              { step: '1. Explicit Question', desc: 'Starts with defined RQ boundary' },
              { step: '2. Primary Evidence', desc: 'Grounded in 25-col matrix data' },
              { step: '3. Cross-Comparison', desc: 'Evaluates competing approaches' },
              { step: '4. Interpretation', desc: 'Explains underlying mechanism' },
              { step: '5. Limitations', desc: 'Identifies unaddressed failure modes' },
              { step: '6. Implication', desc: 'Derives actionable research agenda' },
            ].map((s, idx) => (
              <div key={idx} className="bg-[#F8FAFC] p-3.5 rounded-lg border border-[#E2E8F0] text-xs">
                <span className="font-bold text-[#1E3A8A] block mb-1">{s.step}</span>
                <span className="text-[#64748B]">{s.desc}</span>
              </div>
            ))}
          </div>

          <div className="bg-[#F8FAFC] p-4 rounded-lg border border-[#E2E8F0] text-xs space-y-2">
            <span className="text-[#0F172A] font-bold block">Section-to-RQ Mapping Matrix:</span>
            <div className="space-y-1.5 text-[#475569]">
              {project.manuscript.sections.map((sec) => (
                <div key={sec.id} className="flex items-start gap-2">
                  <span className="font-mono text-[#3B82F6] font-bold">Sec {sec.number}:</span>
                  <span className="text-[#0F172A] font-medium">{sec.title}</span>
                  <span className="text-[#64748B]">→ {sec.researchQuestion}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Timeline */}
      {activeTab === 'timeline' && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs space-y-6">
          <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#3B82F6]" />
            <span>Field Evolution &amp; Milestone Timeline (2022–2026)</span>
          </h3>

          <div className="relative border-l-2 border-[#E2E8F0] ml-4 space-y-8 pl-6">
            {[
              {
                year: 'Late 2022',
                title: 'RT-1: Tokenized Scaling on Robot Fleets',
                desc: 'First proof of scaling discrete tokenized transformers across 130k real-world kitchen trajectories at 3 Hz.',
                significance: 'Established foundation for autoregressive robotic action prediction.',
              },
              {
                year: 'Mid 2023',
                title: 'Diffusion Policy & ACT: Action Chunking Breakthrough',
                desc: 'Introduced score-based continuous action chunking and CVAE transformers, solving multimodal execution jitter.',
                significance: 'Proved continuous chunking out-performs discrete binning by 30%+ in contact tasks.',
              },
              {
                year: 'Late 2023',
                title: 'RT-2 & Open X-Embodiment Collaboration',
                desc: 'VLM co-fine-tuning on internet text + 1M multi-robot trajectories across 22 hardware embodiments.',
                significance: 'Demonstrated emergent semantic transfer from web-scale pretraining.',
              },
              {
                year: '2024–2026',
                title: 'OpenVLA, Octo & Flow-Matching Policies',
                desc: 'Transition to 7B open-source backbones, fast diffusion readout heads, and real-time onboard consumer GPU inference.',
                significance: 'Democratized generalist robotics research with 15–20 Hz execution.',
              },
            ].map((m, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[31px] top-0 w-3.5 h-3.5 rounded-full bg-[#3B82F6] ring-4 ring-white shadow-xs" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#3B82F6]">{m.year}</span>
                <h4 className="text-sm font-bold text-[#0F172A] mt-0.5">{m.title}</h4>
                <p className="text-xs text-[#64748B] mt-1">{m.desc}</p>
                <p className="text-xs text-[#166534] mt-1 font-medium">
                  <strong>Impact:</strong> {m.significance}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
