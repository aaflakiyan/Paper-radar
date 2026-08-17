import { EvidenceMatrixRow, ManuscriptSection, SystematicReviewProject } from '../types';

export const FORBIDDEN_BUZZWORDS = [
  'delve',
  'delving',
  'tapestry',
  'pivotal',
  'transformative',
  'crucial',
  'underscore',
  'underscores',
  'underscoring',
  'showcase',
  'showcases',
  'showcasing',
  'seamless',
  'seamlessly',
  'multifaceted',
  'game-changer',
  'revolutionary',
  'supercharge',
  'empower',
  'groundbreaking',
  'beacon',
  'testament',
];

export function auditManuscriptStyle(content: string): {
  bannedWordsFound: string[];
  totalViolations: number;
  wordCount: number;
  readabilityScore: number;
} {
  if (!content) {
    return { bannedWordsFound: [], totalViolations: 0, wordCount: 0, readabilityScore: 100 };
  }

  const words = content.toLowerCase().match(/\b[a-z-]+\b/g) || [];
  const wordCount = words.length;
  const found: string[] = [];

  for (const forbidden of FORBIDDEN_BUZZWORDS) {
    const regex = new RegExp(`\\b${forbidden}\\b`, 'gi');
    const matches = content.match(regex);
    if (matches && matches.length > 0) {
      found.push(`${forbidden} (${matches.length}x)`);
    }
  }

  // Calculate academic precision score
  const penalty = Math.min(found.length * 15, 80);
  const readabilityScore = Math.max(20, 100 - penalty);

  return {
    bannedWordsFound: found,
    totalViolations: found.length,
    wordCount,
    readabilityScore,
  };
}

export function exportEvidenceMatrixToCSV(rows: EvidenceMatrixRow[]): string {
  const headers = [
    'Paper',
    'Year',
    'Publication Status',
    'Research Problem',
    'Method Family',
    'Architecture',
    'Input Modalities',
    'Representation',
    'Predicted Quantities',
    'Action Output',
    'Training Data',
    'Datasets',
    'Benchmarks',
    'Experimental Setting',
    'Simulation Evidence',
    'Real-World Evidence',
    'Generalisation',
    'Uncertainty',
    'Adaptation',
    'Memory',
    'Safety',
    'Deployment Constraints',
    'Quantitative Findings',
    'Limitations',
    'Code/Data Availability',
    'Evidence Strength',
  ];

  const escapeCSV = (val: string | number | undefined) => {
    if (val === undefined || val === null) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const csvRows = [
    headers.map(escapeCSV).join(','),
    ...rows.map((r) =>
      [
        r.paper,
        r.year,
        r.publicationStatus,
        r.researchProblem,
        r.methodFamily,
        r.architecture,
        r.inputModalities,
        r.representation,
        r.predictedQuantities,
        r.actionOutput,
        r.trainingData,
        r.datasets,
        r.benchmarks,
        r.experimentalSetting,
        r.simulationEvidence,
        r.realWorldEvidence,
        r.generalisation,
        r.uncertainty,
        r.adaptation,
        r.memory,
        r.safety,
        r.deploymentConstraints,
        r.quantitativeFindings,
        r.limitations,
        r.codeDataAvailability,
        r.evidenceStrength,
      ]
        .map(escapeCSV)
        .join(',')
    ),
  ];

  return csvRows.join('\n');
}

export function downloadFile(filename: string, content: string, mimeType: string = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
