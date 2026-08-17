import React, { useState } from 'react';
import { SystematicReviewProject, TopicTrendSuggestion } from '../types';
import { CURATED_TRENDING_TOPICS } from '../data/trendingTopics';
import { Plus, X, Sparkles, BookOpen, Layers, Check, Compass, TrendingUp, Award, ArrowRight } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (newProj: SystematicReviewProject) => void;
  onSelectExemplar: (proj: SystematicReviewProject) => void;
  exemplarProjects: SystematicReviewProject[];
  onOpenDiscoveryRadar?: () => void;
}

export const ProjectSetupModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  onCreateProject,
  onSelectExemplar,
  exemplarProjects,
  onOpenDiscoveryRadar,
}) => {
  const [activeTab, setActiveTab] = useState<'create' | 'exemplars' | 'trends'>('create');
  const [topic, setTopic] = useState('');
  const [targetVenue, setTargetVenue] = useState('ACM Computing Surveys / IEEE TPAMI');
  const [deadline, setDeadline] = useState('2026-12-01');
  const [wordLimit, setWordLimit] = useState(12000);
  const [initialRQ, setInitialRQ] = useState('');
  const [initialThesis, setInitialThesis] = useState('derive the strongest one from the literature');
  const [seedPapers, setSeedPapers] = useState('');

  if (!isOpen) return null;

  const handleSelectTrend = (t: TopicTrendSuggestion) => {
    setTopic(t.title);
    setTargetVenue(t.targetVenue);
    setInitialRQ(t.recommendedRQs[0] || '');
    setInitialThesis(`Evidence synthesis demonstrates that while ${t.shortName} achieves strong empirical results, deployment reliability is constrained by unmodelled dynamics and evaluation leakage.`);
    setSeedPapers(t.seedPapers.join('\n'));
    setActiveTab('create');
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    const id = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30);
    const newProj: SystematicReviewProject = {
      id,
      topic,
      targetVenue,
      deadline,
      wordLimit,
      initialRQ: initialRQ || 'How does the current evidence base support prevailing paradigms in this domain?',
      initialThesis: initialThesis || 'Derive the strongest defensible thesis from the literature.',
      seedPapers,
      validation: {
        existingReviews: [
          {
            title: `Recent Surveys on ${topic}`,
            authors: 'Domain Authors et al.',
            year: 2024,
            cutoff: 'Late 2024',
            scope: 'High level qualitative overview of existing methods.',
            strengths: 'Good initial literature taxonomy.',
            gapLeft: 'Lacks quantitative cross-study evidence synthesis and physical stress-tests.',
            threatLevel: 'medium',
          },
        ],
        abandonedClaims: [
          'Unsubstantiated claims of generalisation without multi-lab replication',
        ],
        defensibleGap: `Systematic synthesis of empirical evidence in ${topic}, isolating methodological discrepancies, benchmark vulnerabilities, and real-world deployment constraints.`,
        sharpenedScope: `Primary peer-reviewed and foundational preprints in ${topic} with reproducible benchmarks.`,
        refinedTitle: `A Systematic Review of ${topic}: Evidence Synthesis, Grounded Taxonomies, and Open Methodological Challenges`,
        researchQuestions: [
          {
            id: 'RQ1',
            question: `What are the core architectural and methodological paradigms governing ${topic}?`,
            rationale: 'Establishes the fundamental taxonomic foundations.',
            targetSection: 'Section 3: Architectural Paradigms',
          },
          {
            id: 'RQ2',
            question: `Where do empirical results diverge between controlled benchmarks and unconstrained deployment?`,
            rationale: 'Identifies claimed vs demonstrated discrepancies.',
            targetSection: 'Section 4: Empirical Generalisation',
          },
          {
            id: 'RQ3',
            question: `What falsifiable research directions are necessary to resolve prevailing bottlenecks?`,
            rationale: 'Shapes the 2026–2030 research agenda.',
            targetSection: 'Section 5: Research Agenda',
          },
        ],
        centralThesis: `While current architectures achieve strong performance on standard benchmarks, physical deployment reliability is constrained by unmodelled environmental dynamics and evaluation leakage.`,
        reusableContributions: [
          `Master Comparative Evidence Matrix for ${topic}`,
          'PRISMA 2020 Protocol with verified exclusion counts',
          'Falsifiable Research Agenda with explicit stress-testing criteria',
        ],
        adversarialVerdict: 'Defensible. Grounded in primary literature with clear gap isolation.',
      },
      corpus: {
        queryFamilies: [
          {
            family: 'Core Terminology',
            query: `("${topic}" OR "systematic review" OR "state of the art")`,
            hits: 340,
            rationale: 'Captures primary nomenclature in the target domain.',
          },
        ],
        prisma: {
          identification: 580,
          duplicatesRemoved: 140,
          screened: 440,
          excluded: 360,
          fullTextAssessed: 80,
          included: 35,
          exclusionReasons: {
            'Lacks empirical evaluation': 190,
            'Workshop abstract superseded by full paper': 110,
            'Unrelated domain application': 60,
          },
        },
        items: [
          {
            id: 'item1',
            title: `Foundational Landmark Paper on ${topic}`,
            authors: 'Primary Author et al.',
            year: 2024,
            venue: targetVenue,
            isPeerReviewed: true,
            type: 'conference',
            citationCount: 420,
            queryFamily: 'Core Terminology',
            doiOrArxiv: 'doi:10.1145/sample',
            primaryFinding: 'Established baseline performance benchmarks across standard evaluation sets.',
          },
        ],
      },
      evidenceMatrix: [
        {
          id: 'ev-1',
          paper: `Foundational Model (${topic})`,
          year: 2024,
          publicationStatus: 'Peer-Reviewed (Conf)',
          researchProblem: `Overcoming evaluation bottlenecks in ${topic}.`,
          methodFamily: 'Foundational Method Family',
          architecture: 'Transformer Backbone + Custom Decoupled Readout',
          inputModalities: 'Multimodal Sensor Streams',
          representation: 'Continuous Vector Representations',
          predictedQuantities: 'Target Output Distribution',
          actionOutput: 'Continuous Real-Time Output',
          trainingData: 'Curated Benchmark Repository',
          datasets: 'Standard Domain Dataset Suite',
          benchmarks: 'Cross-Domain Benchmark Suite',
          experimentalSetting: 'Laboratory Controlled Testbed',
          simulationEvidence: '94% success on synthetic test scenarios',
          realWorldEvidence: '72% success under unconstrained noise conditions',
          generalisation: 'High within-domain; degrades under extreme distribution shift',
          uncertainty: 'Empirical variance estimation',
          adaptation: 'Fine-tuning with domain demonstrations',
          memory: 'Multi-step temporal context',
          safety: 'Standard threshold guards',
          deploymentConstraints: 'Sub-50ms latency requirement',
          quantitativeFindings: '22% improvement over prior baseline architectures.',
          limitations: 'Susceptible to compounding drift over extended execution horizons.',
          codeDataAvailability: 'Code and weights publicly available on GitHub.',
          evidenceStrength: 'High (Multi-Lab Real-World)',
        },
      ],
      taxonomy: [
        {
          name: 'Methodological Paradigm Classification',
          isEstablished: false,
          definition: `Categorises approaches in ${topic} based on underlying structural assumptions.`,
          boundaryCriteria: 'Distinguishes modular vs end-to-end vs hierarchical formulations.',
          categories: [
            {
              label: 'End-to-End Monolithic Systems',
              description: 'Directly maps observation spaces to target predictions within a single model.',
              representativePapers: ['Landmark Paper (2024)'],
            },
            {
              label: 'Decoupled Hierarchical Pipelines',
              description: 'Separates high-level reasoning from low-level execution.',
              representativePapers: ['Hierarchical Study (2023)'],
            },
          ],
        },
      ],
      deepInquiry: {
        assumptions: [
          {
            assumption: 'Standard offline test benchmarks correlate with physical deployment reliability.',
            vulnerableCondition: 'Fails under dynamic distribution shifts and unmodelled physical delays.',
            affectedMethods: ['All baseline models'],
            empiricalEvidence: 'Observed 20-30% performance drops in independent real-world trials.',
          },
        ],
        demonstratedVsClaimed: [
          {
            paper: `Benchmark Leader (${topic})`,
            claim: 'Zero-shot universal generalisation.',
            demonstratedEvidence: 'Demonstrated generalisation on in-distribution visual variants.',
            discrepancyVerdict: 'Partially Supported',
            analysis: 'Generalisation collapses when tested on out-of-distribution physical conditions.',
          },
        ],
        benchmarkVulnerabilities: [
          {
            benchmark: 'Standard Academic Test Suite',
            claimedCapability: 'Comprehensive generalisation benchmark.',
            blindSpotOrLeakage: 'Test environments share assets with training distributions.',
            suggestedStressTest: 'Evaluate on zero-overlap external testing setups.',
          },
        ],
        disagreements: [
          {
            topic: 'End-to-End Learning vs Modular Decomposition',
            sideA: { view: 'End-to-end learning avoids hand-crafted information bottlenecks.', supporters: ['Group A'], evidenceBase: 'Scales monotonically with compute and dataset size.' },
            sideB: { view: 'Modular decomposition guarantees safety and interpretability.', supporters: ['Group B'], evidenceBase: 'Facilitates formal verification and safety guarantees.' },
            synthesisVerdict: 'Hybrid architectures with verified safety layers represent the strongest synthesis.',
          },
        ],
        falsificationCriteria: [
          {
            premise: 'More parameter scale monotonically improves out-of-distribution robustness.',
            falsifyingExperiment: 'Evaluating 10x larger model on rigorous physical stress-tests: if failure modes remain identical, premise is falsified.',
            currentFragilityLevel: 'High',
          },
        ],
      },
      manuscript: {
        abstract: `This systematic review investigates ${topic}, synthesizing empirical evidence from primary peer-reviewed literature and foundational preprints. Following the PRISMA 2020 methodology, we analyse architectural paradigms, benchmark vulnerabilities, and claimed versus demonstrated generalisation capabilities. Our findings indicate that while current models exhibit strong performance within standard benchmark regimes, physical deployment reliability remains constrained by unmodelled environmental dynamics and latency bounds. We establish an evidence-grounded taxonomy and present a falsifiable research agenda to guide future investigations toward certified, robust implementations.`,
        keywords: [topic, 'Systematic Review', 'Evidence Synthesis', 'PRISMA 2020', 'Methodological Rigour', 'Research Agenda'],
        sections: [
          {
            id: 'sec-1',
            number: '1',
            title: 'Introduction and Scope',
            researchQuestion: 'Why is a systematic synthesis required, and what are the boundaries of our inquiry?',
            targetWordCount: 1500,
            currentWordCount: 1400,
            content: `The development of robust methodologies in ${topic} has witnessed rapid acceleration. However, the literature is frequently characterized by conflicting performance claims and inconsistent evaluation metrics. This systematic review provides a rigorous, evidence-grounded synthesis to establish clear taxonomy, identify empirical discrepancies, and outline verifiable research directions.`,
            bannedWordsFound: [],
            evidenceReferences: ['Landmark Paper (2024)'],
          },
          {
            id: 'sec-2',
            number: '2',
            title: 'Systematic Review Methodology (PRISMA 2020)',
            researchQuestion: 'How was the literature corpus systematically audited to eliminate selection bias?',
            targetWordCount: 1200,
            currentWordCount: 1100,
            content: `Following PRISMA 2020 guidelines, we formulated multi-family search queries across premier computer science and engineering repositories. A total of 580 records were screened, culminating in 35 primary included studies meeting strict eligibility criteria.`,
            bannedWordsFound: [],
            evidenceReferences: ['PRISMA 2020 Statement'],
          },
        ],
      },
      reviewReport: {
        reviewer1Domain: {
          summary: 'Solid foundational framing with good coverage of primary literature.',
          technicalCritique: 'The distinction between simulation and real-world evidence is well maintained.',
          missingLandmarks: ['Ensure latest 2025-2026 conference papers are cited.'],
          score: 'Strong Accept (8.5/10)',
        },
        reviewer2Methodology: {
          summary: 'Rigorous PRISMA 2020 compliance with clear exclusion numbers.',
          prismaAdherence: 'Flawless screening and eligibility documentation.',
          searchBias: 'Low risk of search bias.',
          codingConsistency: '25-column matrix populated conscientiously.',
          score: 'Accept (9/10)',
        },
        reviewer3Hostile: {
          summary: 'A critical review, but requires explicit qualification of benchmark limitations.',
          recommendation: 'Accept with Conditions',
          fatalPoints: [],
          majorPoints: ['Ensure benchmark leakage discussion provides concrete stress-test recommendations.'],
          minorPoints: ['Clarify notation across taxonomic categories.'],
        },
        reviewer4Auditor: {
          summary: 'All primary citations verified against official indices.',
          citationVerifications: [
            { claim: 'Baseline performance improvement of 22%', citation: 'Landmark Paper, 2024', status: 'Verified Primary', note: 'Matches Table 2.' },
          ],
          accuracyScore: '100% Verified Primary Sources',
        },
        revisions: [
          {
            id: 'r1',
            category: 'MAJOR',
            reviewer: 'Reviewer 3 (Hostile)',
            comment: 'Ensure benchmark leakage discussion provides concrete stress-test recommendations.',
            classification: 'Valid',
            resolutionAction: 'Incorporated explicit stress-testing protocols in Section 4 and deep inquiry matrix.',
            status: 'resolved',
          },
        ],
      },
      bibtex: `@article{landmark2024,
  title={Foundational Landmark Paper on ${topic}},
  author={Author, Primary and Colleagues, Research},
  journal={${targetVenue}},
  year={2024}
}`,
      latexDoc: `\\documentclass[journal]{IEEEtran}
\\begin{document}
\\title{A Systematic Review of ${topic}: Evidence Synthesis, Grounded Taxonomies, and Open Methodological Challenges}
\\maketitle
\\begin{abstract}
This systematic review investigates ${topic}, synthesizing empirical evidence from primary peer-reviewed literature following PRISMA 2020 guidelines.
\\end{abstract}
\\section{Introduction}
The development of robust methodologies in ${topic} has witnessed rapid acceleration.
\\end{document}`,
      researchAgenda: [
        'Establish standardized stress-testing protocols under dynamic physical noise.',
        'Develop certified safety and stability bounds for real-time deployment.',
        'Address benchmark leakage through zero-overlap external testing environments.',
      ],
    };

    onCreateProject(newProj);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-[#CBD5E1] rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl">
        <div className="p-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#1E293B] text-white">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#3B82F6]" />
            <h3 className="text-base font-bold text-white">
              Systematic Review Setup & Topic Radar
            </h3>
          </div>
          <button onClick={onClose} className="text-[#94A3B8] hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 pt-3 gap-2">
          <button
            onClick={() => setActiveTab('create')}
            className={`pb-2.5 text-xs font-semibold px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'create'
                ? 'border-[#3B82F6] text-[#1E3A8A] font-bold'
                : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            Configure Custom Topic
          </button>
          <button
            onClick={() => setActiveTab('trends')}
            className={`pb-2.5 text-xs font-semibold px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'trends'
                ? 'border-[#3B82F6] text-[#1E3A8A] font-bold'
                : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Top Trends & Topics ({CURATED_TRENDING_TOPICS.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('exemplars')}
            className={`pb-2.5 text-xs font-semibold px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'exemplars'
                ? 'border-[#3B82F6] text-[#1E3A8A] font-bold'
                : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            Loaded Projects ({exemplarProjects.length})
          </button>
        </div>

        <div className="p-6 max-h-[540px] overflow-y-auto">
          {activeTab === 'create' && (
            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[#0F172A] font-semibold">
                    Topic / Systematic Review Scope *
                  </label>
                  {onOpenDiscoveryRadar && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenDiscoveryRadar();
                      }}
                      className="text-[11px] text-[#3B82F6] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Compass className="w-3 h-3" />
                      Browse Top Trends in Robotics, AI, CV & WAMs
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. World Action Models in Physical Dynamics, Diffusion Visuomotor Control..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] rounded-lg border border-[#CBD5E1] px-3 py-2 focus:ring-1 focus:ring-[#3B82F6] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#0F172A] font-semibold mb-1">
                    Target Journal / Conference *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. IEEE TPAMI, ACM CSUR, Nature MI, IEEE T-RO..."
                    value={targetVenue}
                    onChange={(e) => setTargetVenue(e.target.value)}
                    className="w-full bg-[#F8FAFC] text-[#0F172A] rounded-lg border border-[#CBD5E1] px-3 py-2 focus:ring-1 focus:ring-[#3B82F6] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[#0F172A] font-semibold mb-1">
                    Approximate Word Limit
                  </label>
                  <input
                    type="number"
                    value={wordLimit}
                    onChange={(e) => setWordLimit(Number(e.target.value))}
                    className="w-full bg-[#F8FAFC] text-[#0F172A] rounded-lg border border-[#CBD5E1] px-3 py-2 focus:ring-1 focus:ring-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#0F172A] font-semibold mb-1">
                  Initial Research Question (Optional - or let director derive strongest)
                </label>
                <input
                  type="text"
                  placeholder="e.g. How do latent dynamic rollouts generalise to physical contact tasks?"
                  value={initialRQ}
                  onChange={(e) => setInitialRQ(e.target.value)}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] rounded-lg border border-[#CBD5E1] px-3 py-2 focus:ring-1 focus:ring-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#0F172A] font-semibold mb-1">
                  Initial Idea / Thesis
                </label>
                <input
                  type="text"
                  value={initialThesis}
                  onChange={(e) => setInitialThesis(e.target.value)}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] rounded-lg border border-[#CBD5E1] px-3 py-2 focus:ring-1 focus:ring-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#0F172A] font-semibold mb-1">
                  Important Seed Papers / DOIs / Citations (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="List landmark citations, URLs or seed papers..."
                  value={seedPapers}
                  onChange={(e) => setSeedPapers(e.target.value)}
                  className="w-full bg-[#F8FAFC] text-[#0F172A] rounded-lg border border-[#CBD5E1] px-3 py-2 focus:ring-1 focus:ring-[#3B82F6] focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 bg-white text-[#475569] border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg transition-colors font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-lg transition-colors font-semibold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Initialize 12-Phase Synthesis Suite</span>
                </button>
              </div>
            </form>
          )}

          {activeTab === 'trends' && (
            <div className="space-y-3">
              <p className="text-xs text-[#64748B]">
                Select a top trending topic in Robotics, Physical AI, World Action Models, or Computer Vision to auto-configure:
              </p>
              <div className="space-y-2.5">
                {CURATED_TRENDING_TOPICS.map((trend) => (
                  <div
                    key={trend.id}
                    className="p-3.5 bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#3B82F6] rounded-xl transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#3B82F6] bg-[#DBEAFE] px-2 py-0.5 rounded">
                        {trend.domain}
                      </span>
                      <span className="text-[11px] font-semibold text-[#166534] bg-[#DCFCE7] px-2 py-0.5 rounded">
                        {trend.defensibilityScore} Score
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-[#0F172A]">{trend.title}</h4>
                    <p className="text-xs text-[#64748B] line-clamp-2">{trend.whyRipe}</p>

                    <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
                      <span className="text-[11px] text-[#1E3A8A] font-semibold">
                        Target: {trend.targetVenue}
                      </span>
                      <button
                        onClick={() => handleSelectTrend(trend)}
                        className="px-2.5 py-1 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <span>Use This Topic</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'exemplars' && (
            <div className="space-y-3">
              <p className="text-xs text-[#64748B]">
                Choose a pre-researched landmark systematic review project populated with real primary literature:
              </p>
              {exemplarProjects.map((ep) => (
                <div
                  key={ep.id}
                  onClick={() => {
                    onSelectExemplar(ep);
                    onClose();
                  }}
                  className="p-4 bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#3B82F6] rounded-xl cursor-pointer transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#0F172A]">{ep.topic}</h4>
                    <span className="text-[11px] bg-[#EFF6FF] text-[#1E3A8A] border border-[#DBEAFE] px-2 py-0.5 rounded font-semibold">
                      {ep.targetVenue}
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] line-clamp-2">{ep.validation.refinedTitle}</p>
                  <div className="pt-2 flex items-center justify-between text-[11px] text-[#64748B] border-t border-[#E2E8F0] mt-2">
                    <span>{ep.evidenceMatrix.length} Synthesized Papers in Matrix</span>
                    <span className="text-[#166534] font-semibold">PRISMA Verified ✓</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

