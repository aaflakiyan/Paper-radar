import React, { useState } from 'react';
import { TopicTrendSuggestion, SystematicReviewProject } from '../types';
import { CURATED_TRENDING_TOPICS } from '../data/trendingTopics';
import { 
  Compass, 
  Sparkles, 
  Search, 
  BookOpen, 
  TrendingUp, 
  Award, 
  Layers, 
  FileText, 
  CheckCircle2, 
  ExternalLink, 
  ChevronRight, 
  Cpu, 
  RefreshCw, 
  X,
  Target,
  ArrowRight
} from 'lucide-react';

interface TopicTrendDiscoveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic: (suggestion: TopicTrendSuggestion) => void;
  onGenerateFullPaperForTopic: (suggestion: TopicTrendSuggestion) => void;
  isGenerating?: boolean;
}

export const TopicTrendDiscoveryModal: React.FC<TopicTrendDiscoveryModalProps> = ({
  isOpen,
  onClose,
  onSelectTopic,
  onGenerateFullPaperForTopic,
  isGenerating = false,
}) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [topics, setTopics] = useState<TopicTrendSuggestion[]>(CURATED_TRENDING_TOPICS);
  const [selectedTopicDetail, setSelectedTopicDetail] = useState<TopicTrendSuggestion | null>(CURATED_TRENDING_TOPICS[0]);
  const [isScanningAI, setIsScanningAI] = useState<boolean>(false);
  const [customKeywordInput, setCustomKeywordInput] = useState<string>('');
  const [aiScanStatus, setAiScanStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const domains = [
    'All',
    'Robotics & Physical AI',
    'World Action Models & Physical Dynamics',
    'Computer Vision & Spatial Intelligence',
    'Physical AI & Whole-Body Humanoid Control',
    'Frontier AI & Reasoning Models'
  ];

  const filteredTopics = topics.filter((t) => {
    const matchesDomain = selectedDomain === 'All' || t.domain.toLowerCase().includes(selectedDomain.toLowerCase()) || selectedDomain.toLowerCase().includes(t.domain.toLowerCase());
    const matchesSearch = 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.whyRipe.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.domain.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesSearch;
  });

  const handleScanLiveTrends = async () => {
    setIsScanningAI(true);
    setAiScanStatus('Analyzing 2024–2026 literature frontier with Gemini 3.7...');
    try {
      const response = await fetch('/api/review/discover-topics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain: selectedDomain === 'All' ? 'Robotics, Physical AI, World Action Models, Computer Vision, Embodied AI' : selectedDomain,
          customKeywords: customKeywordInput.trim() || 'Physical AI, World Action Models, Visuomotor Diffusion, Sim-to-Real, Spatial Intelligence',
        }),
      });

      const data = await response.json();
      if (data.success && data.topics && Array.isArray(data.topics) && data.topics.length > 0) {
        setTopics((prev) => [...data.topics, ...prev]);
        setSelectedTopicDetail(data.topics[0]);
        setAiScanStatus(`Discovered ${data.topics.length} new high-impact review topics!`);
      } else {
        setAiScanStatus('Offline mode active. Loaded curated landmark review frontiers.');
      }
    } catch (err) {
      console.error('Scan error:', err);
      setAiScanStatus('Loaded curated high-impact topics.');
    } finally {
      setIsScanningAI(false);
      setTimeout(() => setAiScanStatus(null), 4000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0F172A]/80 backdrop-blur-xs flex items-center justify-center p-3 md:p-6 animate-in fade-in duration-150">
      <div className="bg-white border border-[#CBD5E1] rounded-2xl w-full max-w-6xl h-[90vh] max-h-[850px] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 bg-[#1E293B] border-b border-[#334155] flex items-center justify-between text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#3B82F6] rounded-lg">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Interactive Topic & Trend Discovery Oracle
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#3B82F6] text-white px-2 py-0.5 rounded-full">
                  Tier-1 Journal Edition
                </span>
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Continuous research radar across Robotics, Physical AI, World Action Models, Computer Vision & Spatial Intelligence.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#94A3B8] hover:text-white hover:bg-[#334155] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live AI Scanner Bar */}
        <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-6 py-3 shrink-0 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[280px]">
            <Sparkles className="w-4 h-4 text-[#3B82F6] shrink-0" />
            <input
              type="text"
              placeholder="Ask Gemini to scan specific niche (e.g. Bimanual humanoid locomanipulation, 4D Gaussian SLAM, Action world models)..."
              value={customKeywordInput}
              onChange={(e) => setCustomKeywordInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleScanLiveTrends()}
              className="flex-1 bg-white border border-[#CBD5E1] rounded-lg px-3 py-1.5 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleScanLiveTrends}
              disabled={isScanningAI}
              className="px-3.5 py-1.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanningAI ? 'animate-spin' : ''}`} />
              <span>{isScanningAI ? 'Scanning Literature...' : 'Discover Live Trends with Gemini'}</span>
            </button>
          </div>
        </div>

        {aiScanStatus && (
          <div className="bg-[#EFF6FF] border-b border-[#BFDBFE] px-6 py-1.5 text-xs text-[#1E3A8A] font-medium flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>{aiScanStatus}</span>
          </div>
        )}

        {/* Domain Filter Pills */}
        <div className="px-6 py-2.5 bg-white border-b border-[#E2E8F0] flex items-center gap-2 overflow-x-auto shrink-0">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider shrink-0 mr-1">
            Domains:
          </span>
          {domains.map((dom) => (
            <button
              key={dom}
              onClick={() => setSelectedDomain(dom)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedDomain === dom
                  ? 'bg-[#1E293B] text-white'
                  : 'bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]'
              }`}
            >
              {dom}
            </button>
          ))}
        </div>

        {/* Main Content: Split Master-Detail Layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Column: List of Topics */}
          <div className="w-1/2 md:w-5/12 border-r border-[#E2E8F0] flex flex-col bg-[#F8FAFC]">
            <div className="p-3 border-b border-[#E2E8F0] bg-white">
              <div className="relative">
                <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter topics, methods, authors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg pl-9 pr-3 py-1.5 text-xs text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
              {filteredTopics.length === 0 ? (
                <div className="text-center py-12 text-[#64748B] text-xs">
                  No matching topics found. Click &quot;Discover Live Trends&quot; to generate new suggestions.
                </div>
              ) : (
                filteredTopics.map((item) => {
                  const isSelected = selectedTopicDetail?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedTopicDetail(item)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                        isSelected
                          ? 'bg-[#EFF6FF] border-[#3B82F6] ring-1 ring-[#3B82F6]'
                          : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#3B82F6] bg-[#DBEAFE] px-2 py-0.5 rounded">
                          {item.domain}
                        </span>
                        <span className="text-[11px] font-bold text-[#166534] bg-[#DCFCE7] px-1.5 py-0.5 rounded">
                          {item.defensibilityScore} Feasibility
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-[#0F172A] leading-snug line-clamp-2 mb-1">
                        {item.title}
                      </h4>

                      <p className="text-[11px] text-[#64748B] line-clamp-2 mb-2">
                        {item.whyRipe}
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-[#475569] pt-2 border-t border-[#E2E8F0]/60">
                        <span className="font-semibold text-[#1E3A8A] truncate max-w-[170px]">
                          {item.targetVenue}
                        </span>
                        <span className="text-[#3B82F6] flex items-center gap-0.5 font-medium shrink-0">
                          Inspect <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Selected Topic Deep Rationale & 1-Click Launchers */}
          <div className="w-1/2 md:w-7/12 flex flex-col bg-white overflow-y-auto">
            {selectedTopicDetail ? (
              <div className="p-6 space-y-5">
                {/* Topic Header */}
                <div className="border-b border-[#E2E8F0] pb-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-bold bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE] px-2.5 py-0.5 rounded-full">
                      {selectedTopicDetail.domain}
                    </span>
                    <span className="text-xs font-semibold bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {selectedTopicDetail.urgency}
                    </span>
                    <span className="text-xs font-semibold bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      {selectedTopicDetail.defensibilityScore} Acceptance Score
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0F172A] leading-tight mb-2">
                    {selectedTopicDetail.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-bold text-[#0F172A]">Target Venue:</span>
                    <span className="text-[#1E3A8A] font-semibold bg-[#F1F5F9] px-2 py-0.5 rounded">
                      {selectedTopicDetail.targetVenue}
                    </span>
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-stretch justify-between shadow-xs">
                  <div className="text-xs space-y-0.5">
                    <div className="font-bold text-[#0F172A] flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#3B82F6]" />
                      Ready to Build this Systematic Review?
                    </div>
                    <p className="text-[#64748B]">
                      Initialize the 12-phase systematic suite or auto-generate the complete tier-1 manuscript.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => {
                        onSelectTopic(selectedTopicDetail);
                        onClose();
                      }}
                      className="px-3.5 py-2 bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] rounded-lg text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Layers className="w-4 h-4 text-[#475569]" />
                      <span>Launch 12-Phase Suite</span>
                    </button>

                    <button
                      onClick={() => {
                        onGenerateFullPaperForTopic(selectedTopicDetail);
                        onClose();
                      }}
                      disabled={isGenerating}
                      className="px-4 py-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <FileText className="w-4 h-4" />
                      <span>{isGenerating ? 'Synthesizing...' : '1-Click Generate Full Paper'}</span>
                    </button>
                  </div>
                </div>

                {/* Why Ripe & Defensible Gap */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-2">
                    <h5 className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-[#E11D48]" />
                      Why This Review is Ripe Now
                    </h5>
                    <p className="text-xs text-[#334155] leading-relaxed">
                      {selectedTopicDetail.whyRipe}
                    </p>
                  </div>

                  <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-2">
                    <h5 className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                      <Target className="w-4 h-4 text-[#16A34A]" />
                      Defensible Research Gap
                    </h5>
                    <p className="text-xs text-[#334155] leading-relaxed">
                      {selectedTopicDetail.noveltyGap}
                    </p>
                  </div>
                </div>

                {/* Formulated Research Questions */}
                <div className="space-y-2.5">
                  <h5 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#3B82F6]" />
                    Formulated Research Questions (RQ1–RQ4)
                  </h5>
                  <div className="space-y-2">
                    {selectedTopicDetail.recommendedRQs.map((rq, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-[#1E293B] font-medium flex items-start gap-2.5"
                      >
                        <span className="font-bold text-[#3B82F6] bg-[#DBEAFE] px-1.5 py-0.5 rounded shrink-0">
                          RQ{idx + 1}
                        </span>
                        <span>{rq}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Landmark Seed Papers */}
                <div className="space-y-2.5">
                  <h5 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#D97706]" />
                    Key Landmark Literature & Seed Papers
                  </h5>
                  <div className="space-y-1.5">
                    {selectedTopicDetail.seedPapers.map((paper, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs text-[#334155] flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                        <span className="font-medium">{paper}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expected Impact */}
                <div className="p-3 bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl text-xs text-[#166534] flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <div>
                    <span className="font-bold">Projected Academic Impact: </span>
                    {selectedTopicDetail.estimatedImpact}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center p-12 text-center text-[#64748B] text-xs">
                Select a trending topic on the left to view its defensible gap, research questions, and launch actions.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
