export type PublicationType = 'Peer-Reviewed (Journal)' | 'Peer-Reviewed (Conf)' | 'Preprint (ArXiv)' | 'Workshop';

export type EvidenceStrengthType =
  | 'High (Multi-Lab Real-World)'
  | 'Moderate (Single-Lab Real-World)'
  | 'Preliminary (Simulation Only)'
  | 'Theoretical / Heuristic';

export interface ExistingReview {
  title: string;
  authors: string;
  year: number;
  cutoff: string;
  scope: string;
  strengths: string;
  gapLeft: string;
  threatLevel: 'high' | 'medium' | 'low';
}

export interface ResearchQuestion {
  id: string;
  question: string;
  rationale: string;
  targetSection: string;
}

export interface ValidationReport {
  existingReviews: ExistingReview[];
  abandonedClaims: string[];
  defensibleGap: string;
  sharpenedScope: string;
  refinedTitle: string;
  researchQuestions: ResearchQuestion[];
  centralThesis: string;
  reusableContributions: string[];
  adversarialVerdict: string;
}

export interface QueryFamily {
  family: string;
  query: string;
  hits: number;
  rationale: string;
}

export interface CorpusItem {
  id: string;
  title: string;
  authors: string;
  year: number;
  venue: string;
  isPeerReviewed: boolean;
  type: 'journal' | 'conference' | 'preprint' | 'workshop';
  citationCount: number;
  queryFamily: string;
  doiOrArxiv: string;
  primaryFinding: string;
}

export interface PrismaMetrics {
  identification: number;
  duplicatesRemoved: number;
  screened: number;
  excluded: number;
  fullTextAssessed: number;
  included: number;
  exclusionReasons: { [reason: string]: number };
}

export interface EvidenceMatrixRow {
  id: string;
  paper: string;
  year: number;
  publicationStatus: PublicationType;
  researchProblem: string;
  methodFamily: string;
  architecture: string;
  inputModalities: string;
  representation: string;
  predictedQuantities: string;
  actionOutput: string;
  trainingData: string;
  datasets: string;
  benchmarks: string;
  experimentalSetting: string;
  simulationEvidence: string;
  realWorldEvidence: string;
  generalisation: string;
  uncertainty: string;
  adaptation: string;
  memory: string;
  safety: string;
  deploymentConstraints: string;
  quantitativeFindings: string;
  limitations: string;
  codeDataAvailability: string;
  evidenceStrength: EvidenceStrengthType;
}

export interface TaxonomyDimension {
  name: string;
  isEstablished: boolean; // true: established terminology, false: author-proposed framework
  definition: string;
  boundaryCriteria: string;
  categories: {
    label: string;
    description: string;
    representativePapers: string[];
  }[];
}

export interface DeepInquiryAssumption {
  assumption: string;
  vulnerableCondition: string;
  affectedMethods: string[];
  empiricalEvidence: string;
}

export interface DemonstratedVsClaimed {
  paper: string;
  claim: string;
  demonstratedEvidence: string;
  discrepancyVerdict: 'Fully Supported' | 'Partially Supported' | 'Exaggerated Claim' | 'Untested Extrapolation';
  analysis: string;
}

export interface BenchmarkVulnerability {
  benchmark: string;
  claimedCapability: string;
  blindSpotOrLeakage: string;
  suggestedStressTest: string;
}

export interface LiteratureDisagreement {
  topic: string;
  sideA: { view: string; supporters: string[]; evidenceBase: string };
  sideB: { view: string; supporters: string[]; evidenceBase: string };
  synthesisVerdict: string;
}

export interface FalsificationCriterion {
  premise: string;
  falsifyingExperiment: string;
  currentFragilityLevel: 'High' | 'Medium' | 'Low';
}

export interface ManuscriptSection {
  id: string;
  number: string;
  title: string;
  researchQuestion: string;
  targetWordCount: number;
  currentWordCount: number;
  content: string;
  bannedWordsFound: string[];
  evidenceReferences: string[];
}

export interface ReviewerFeedback {
  reviewer1Domain: {
    summary: string;
    technicalCritique: string;
    missingLandmarks: string[];
    score: string;
  };
  reviewer2Methodology: {
    summary: string;
    prismaAdherence: string;
    searchBias: string;
    codingConsistency: string;
    score: string;
  };
  reviewer3Hostile: {
    summary: string;
    recommendation: 'Reject' | 'Major Revision' | 'Accept with Conditions';
    fatalPoints: string[];
    majorPoints: string[];
    minorPoints: string[];
  };
  reviewer4Auditor: {
    summary: string;
    citationVerifications: {
      claim: string;
      citation: string;
      status: 'Verified Primary' | 'Preprint Reliance' | 'Overstated Claim' | 'Accurate';
      note: string;
    }[];
    accuracyScore: string;
  };
  revisions: {
    id: string;
    category: 'FATAL' | 'MAJOR' | 'MINOR';
    reviewer: string;
    comment: string;
    classification: 'Valid' | 'Partly Valid' | 'Unsupported' | 'Conflicting';
    resolutionAction: string;
    status: 'resolved' | 'pending';
  }[];
}

export interface TopicTrendSuggestion {
  id: string;
  domain: string;
  title: string;
  shortName: string;
  targetVenue: string;
  urgency: string;
  whyRipe: string;
  noveltyGap: string;
  recommendedRQs: string[];
  seedPapers: string[];
  estimatedImpact: string;
  defensibilityScore: string;
}

export interface SystematicReviewProject {
  id: string;
  topic: string;
  targetVenue: string;
  deadline: string;
  wordLimit: number;
  initialRQ: string;
  initialThesis: string;
  seedPapers: string;
  
  // Phase 1 to 12 data structures
  validation: ValidationReport;
  corpus: {
    queryFamilies: QueryFamily[];
    prisma: PrismaMetrics;
    items: CorpusItem[];
  };
  evidenceMatrix: EvidenceMatrixRow[];
  taxonomy: TaxonomyDimension[];
  deepInquiry: {
    assumptions: DeepInquiryAssumption[];
    demonstratedVsClaimed: DemonstratedVsClaimed[];
    benchmarkVulnerabilities: BenchmarkVulnerability[];
    disagreements: LiteratureDisagreement[];
    falsificationCriteria: FalsificationCriterion[];
  };
  manuscript: {
    abstract: string;
    keywords: string[];
    sections: ManuscriptSection[];
  };
  reviewReport: ReviewerFeedback;
  
  // Deliverables
  bibtex: string;
  latexDoc: string;
  researchAgenda: string[];
}

