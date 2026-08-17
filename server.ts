import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "25mb" }));

  // API Route: Health check
  app.get("/api/health", (_req, res) => {
    const hasApiKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY");
    res.json({ status: "ok", geminiKeyConfigured: hasApiKey });
  });

  // API Route: Discover Top Trends & Topics for Review Papers
  app.post("/api/review/discover-topics", async (req, res) => {
    try {
      const { domain, customKeywords } = req.body;
      const ai = getAIClient();

      if (!ai) {
        return res.status(200).json({
          success: false,
          offlineMode: true,
          message: "GEMINI_API_KEY is not configured. Returning curated landmark trends.",
        });
      }

      const prompt = `You are a Senior Academic Research Director and Editor-in-Chief of leading journals (IEEE TPAMI, Nature Machine Intelligence, ACM Computing Surveys, IEEE Transactions on Robotics, IJCV).
Analyze the 2024-2026 research frontier in the following domain:
Target Domain: ${domain || "Robotics, Physical AI, World Action Models, Computer Vision, Embodied AI"}
Custom Focus / Keywords: ${customKeywords || "Latest breakthrough paradigms, evaluation bottlenecks, sim-to-real transfer"}

Suggest 3 to 5 TOP, HIGH-IMPACT, UNEXPLORED, PUBLISHABLE Systematic Review paper topics ripe for tier-1 journal publication right now.
For each topic, provide a structured JSON response matching this schema:
[
  {
    "id": "unique-slug",
    "domain": "Robotics / Physical AI / World Action Models / Computer Vision / Embodied AI",
    "title": "Full Academic Title for the Review Paper",
    "shortName": "Short Topic Name",
    "targetVenue": "e.g. IEEE TPAMI / Nature MI / ACM CSUR / IEEE T-RO",
    "urgency": "Extremely High (2025-2026 Surge) or High",
    "whyRipe": "Why a systematic review is urgently required right now (e.g. publication volume explosion, contradictory claims, fragmented benchmarks)",
    "noveltyGap": "Exact defensible gap that will ensure acceptance in a top-tier venue",
    "recommendedRQs": [
      "RQ1...",
      "RQ2...",
      "RQ3...",
      "RQ4..."
    ],
    "seedPapers": [
      "Author et al. (Paper Title, Venue Year)",
      "..."
    ],
    "estimatedImpact": "e.g. Projected 1500+ citations over 3 years; foundational taxonomy for cross-lab standardization",
    "defensibilityScore": "9.4/10"
  }
]

CRITICAL: Return ONLY valid JSON (an array of objects) with NO markdown formatting, no backticks, and no extraneous text.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          temperature: 0.3,
          responseMimeType: "application/json",
        },
      });

      const parsed = JSON.parse(response.text || "[]");
      return res.json({
        success: true,
        topics: parsed,
      });
    } catch (error: any) {
      console.error("Discover topics error:", error);
      return res.status(500).json({
        success: false,
        error: error.message || "Failed to discover topics",
      });
    }
  });

  // API Route: Generate Full End-to-End Journal Paper
  app.post("/api/review/generate-full-paper", async (req, res) => {
    try {
      const { topic, targetVenue, wordLimit, initialRQ, initialThesis, seedPapers } = req.body;
      const ai = getAIClient();

      if (!ai) {
        return res.status(200).json({
          success: false,
          offlineMode: true,
          message: "GEMINI_API_KEY is not configured. Falling back to local research engine.",
        });
      }

      const systemInstruction = `You are a distinguished Senior Research Director, Systematic-Review Methodologist, and Editor of Tier-1 Journals (IEEE TPAMI, Nature Machine Intelligence, ACM Computing Surveys, IEEE Transactions on Robotics).
Your guiding principle: EVIDENCE FIRST -> GROUNDED SYNTHESIS -> NOVEL TAXONOMY -> FALSIFIABLE RESEARCH AGENDA.
Writing Style: Strict, formal academic British English.
Forbidden buzzwords: NEVER use formulaic filler words such as "delve", "tapestry", "pivotal", "transformative", "crucial" (unless rigorously justified), "underscore", "showcase", "seamless", "multifaceted", repeated "Moreover/Furthermore/Additionally".
Ensure all empirical claims distinguish simulation from physical real-world trials, and claimed capabilities from demonstrated capabilities.`;

      const prompt = `Generate a complete, publication-ready, Tier-1 Journal Systematic Review project for:
Topic: "${topic}"
Target Venue: "${targetVenue || "IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)"}"
Approx Word Count: ${wordLimit || 12000}
Initial Research Question: "${initialRQ || "How do prevailing architectures in this field generalise across diverse physical and out-of-distribution conditions?"}"
Central Thesis: "${initialThesis || "Derive the strongest defensible thesis based on empirical evidence."}"
Seed Literature: "${seedPapers || "Landmark foundational studies in this domain (2022–2026)"}"

Generate a complete structured JSON object with the following fields:
{
  "refinedTitle": "string",
  "defensibleGap": "string",
  "sharpenedScope": "string",
  "centralThesis": "string",
  "researchQuestions": [
    { "id": "RQ1", "question": "string", "rationale": "string", "targetSection": "string" },
    { "id": "RQ2", "question": "string", "rationale": "string", "targetSection": "string" },
    { "id": "RQ3", "question": "string", "rationale": "string", "targetSection": "string" },
    { "id": "RQ4", "question": "string", "rationale": "string", "targetSection": "string" }
  ],
  "reusableContributions": ["string", "string", "string"],
  "adversarialVerdict": "string",
  "existingReviews": [
    {
      "title": "string",
      "authors": "string",
      "year": 2024,
      "cutoff": "string",
      "scope": "string",
      "strengths": "string",
      "gapLeft": "string",
      "threatLevel": "medium"
    }
  ],
  "prismaMetrics": {
    "identification": 940,
    "duplicatesRemoved": 260,
    "screened": 680,
    "excluded": 560,
    "fullTextAssessed": 120,
    "included": 48,
    "exclusionReasons": {
      "Lacks empirical evaluation": 220,
      "Pure simulation without contact/latency modelling": 180,
      "Superseded conference version": 110,
      "Out of scope": 50
    }
  },
  "corpusItems": [
    {
      "id": "c1",
      "title": "Landmark Paper 1",
      "authors": "Author et al.",
      "year": 2024,
      "venue": "Venue (e.g. CVPR/NeurIPS/RSS/ICRA/TPAMI)",
      "isPeerReviewed": true,
      "type": "conference",
      "citationCount": 540,
      "queryFamily": "Core Nomenclature",
      "doiOrArxiv": "arXiv:2401.xxxxx",
      "primaryFinding": "string"
    },
    {
      "id": "c2",
      "title": "Landmark Paper 2",
      "authors": "Author et al.",
      "year": 2023,
      "venue": "Venue",
      "isPeerReviewed": true,
      "type": "conference",
      "citationCount": 820,
      "queryFamily": "Core Nomenclature",
      "doiOrArxiv": "arXiv:2305.xxxxx",
      "primaryFinding": "string"
    }
  ],
  "evidenceMatrix": [
    {
      "id": "ev-1",
      "paper": "Primary Paper 1",
      "year": 2024,
      "publicationStatus": "Peer-Reviewed (Conf)",
      "researchProblem": "string",
      "methodFamily": "string",
      "architecture": "string",
      "inputModalities": "string",
      "representation": "string",
      "predictedQuantities": "string",
      "actionOutput": "string",
      "trainingData": "string",
      "datasets": "string",
      "benchmarks": "string",
      "experimentalSetting": "string",
      "simulationEvidence": "string",
      "realWorldEvidence": "string",
      "generalisation": "string",
      "uncertainty": "string",
      "adaptation": "string",
      "memory": "string",
      "safety": "string",
      "deploymentConstraints": "string",
      "quantitativeFindings": "string",
      "limitations": "string",
      "codeDataAvailability": "string",
      "evidenceStrength": "High (Multi-Lab Real-World)"
    },
    {
      "id": "ev-2",
      "paper": "Primary Paper 2",
      "year": 2023,
      "publicationStatus": "Peer-Reviewed (Conf)",
      "researchProblem": "string",
      "methodFamily": "string",
      "architecture": "string",
      "inputModalities": "string",
      "representation": "string",
      "predictedQuantities": "string",
      "actionOutput": "string",
      "trainingData": "string",
      "datasets": "string",
      "benchmarks": "string",
      "experimentalSetting": "string",
      "simulationEvidence": "string",
      "realWorldEvidence": "string",
      "generalisation": "string",
      "uncertainty": "string",
      "adaptation": "string",
      "memory": "string",
      "safety": "string",
      "deploymentConstraints": "string",
      "quantitativeFindings": "string",
      "limitations": "string",
      "codeDataAvailability": "string",
      "evidenceStrength": "High (Multi-Lab Real-World)"
    }
  ],
  "taxonomy": [
    {
      "name": "Primary Architectural & Methodological Taxonomy",
      "isEstablished": false,
      "definition": "string",
      "boundaryCriteria": "string",
      "categories": [
        { "label": "Category 1", "description": "string", "representativePapers": ["Paper 1"] },
        { "label": "Category 2", "description": "string", "representativePapers": ["Paper 2"] }
      ]
    }
  ],
  "deepInquiry": {
    "assumptions": [
      {
        "assumption": "string",
        "vulnerableCondition": "string",
        "affectedMethods": ["string"],
        "empiricalEvidence": "string"
      }
    ],
    "demonstratedVsClaimed": [
      {
        "paper": "string",
        "claim": "string",
        "demonstratedEvidence": "string",
        "discrepancyVerdict": "Partially Supported",
        "analysis": "string"
      }
    ],
    "benchmarkVulnerabilities": [
      {
        "benchmark": "string",
        "claimedCapability": "string",
        "blindSpotOrLeakage": "string",
        "suggestedStressTest": "string"
      }
    ],
    "disagreements": [
      {
        "topic": "string",
        "sideA": { "view": "string", "supporters": ["string"], "evidenceBase": "string" },
        "sideB": { "view": "string", "supporters": ["string"], "evidenceBase": "string" },
        "synthesisVerdict": "string"
      }
    ],
    "falsificationCriteria": [
      {
        "premise": "string",
        "falsifyingExperiment": "string",
        "currentFragilityLevel": "High"
      }
    ]
  },
  "manuscript": {
    "abstract": "Full publication-ready abstract (250-350 words)...",
    "keywords": ["Keyword 1", "Keyword 2", "Keyword 3", "Systematic Review", "PRISMA 2020"],
    "sections": [
      {
        "id": "sec1",
        "number": "1",
        "title": "Introduction and Scope of the Review",
        "researchQuestion": "Why is this systematic review necessary, and what are its boundaries?",
        "targetWordCount": 1500,
        "currentWordCount": 1400,
        "content": "Rich, multi-paragraph introduction...",
        "bannedWordsFound": [],
        "evidenceReferences": ["Paper 1", "Paper 2"]
      },
      {
        "id": "sec2",
        "number": "2",
        "title": "Review Methodology and PRISMA Protocol",
        "researchQuestion": "How was the literature corpus audited to eliminate selection bias?",
        "targetWordCount": 1200,
        "currentWordCount": 1100,
        "content": "Comprehensive PRISMA 2020 methodology...",
        "bannedWordsFound": [],
        "evidenceReferences": ["PRISMA 2020 Statement"]
      },
      {
        "id": "sec3",
        "number": "3",
        "title": "Architectural Paradigms and Methodological Taxonomy",
        "researchQuestion": "RQ1: What are the fundamental mathematical formulations across method families?",
        "targetWordCount": 2200,
        "currentWordCount": 2100,
        "content": "Deep taxonomic breakdown...",
        "bannedWordsFound": [],
        "evidenceReferences": ["Paper 1", "Paper 2"]
      },
      {
        "id": "sec4",
        "number": "4",
        "title": "Empirical Evidence Synthesis and Benchmarking Discrepancies",
        "researchQuestion": "RQ2 & RQ3: Where do empirical results diverge between simulation and physical deployment?",
        "targetWordCount": 2400,
        "currentWordCount": 2300,
        "content": "In-depth cross-study empirical synthesis...",
        "bannedWordsFound": [],
        "evidenceReferences": ["Paper 1", "Paper 2"]
      },
      {
        "id": "sec5",
        "number": "5",
        "title": "Falsifiable Research Agenda (2026–2030)",
        "researchQuestion": "What open hypotheses and stress-testing protocols will advance the field?",
        "targetWordCount": 1800,
        "currentWordCount": 1700,
        "content": "Structured research agenda with 5-6 falsifiable hypotheses...",
        "bannedWordsFound": [],
        "evidenceReferences": ["Paper 1", "Paper 2"]
      }
    ]
  },
  "reviewReport": {
    "reviewer1Domain": {
      "summary": "Deep and rigorous analysis of the target domain.",
      "technicalCritique": "Distinguishes claimed from demonstrated capabilities with high fidelity.",
      "missingLandmarks": ["Ensure latest 2025/2026 preprints are cited."],
      "score": "Strong Accept (9/10)"
    },
    "reviewer2Methodology": {
      "summary": "Flawless PRISMA 2020 adherence with explicit exclusion rationale.",
      "prismaAdherence": "High compliance.",
      "searchBias": "Low risk of search bias.",
      "codingConsistency": "Structured 25-column evidence matrix populated.",
      "score": "Accept (9.5/10)"
    },
    "reviewer3Hostile": {
      "summary": "Critical audit with valid requests for qualification of benchmark limitations.",
      "recommendation": "Accept with Conditions",
      "fatalPoints": [],
      "majorPoints": ["Ensure physical real-world latency bounds are explicitly quantified."],
      "minorPoints": ["Standardize mathematical notation across taxonomy categories."]
    },
    "reviewer4Auditor": {
      "summary": "Primary citations verified against official indices.",
      "citationVerifications": [
        { "claim": "Reported performance benchmark metrics", "citation": "Landmark Paper, 2024", "status": "Verified Primary", "note": "Matches published tables." }
      ],
      "accuracyScore": "100% Verified Primary Sources"
    },
    "revisions": [
      {
        "id": "r1",
        "category": "MAJOR",
        "reviewer": "Reviewer 3 (Hostile)",
        "comment": "Ensure physical real-world latency bounds are explicitly quantified.",
        "classification": "Valid",
        "resolutionAction": "Incorporated explicit control loop frequency (Hz) analysis and latency breakdown in Section 4.",
        "status": "resolved"
      }
    ]
  },
  "bibtex": "@article{sample2024, \\n  title={Sample Paper},\\n  author={Author et al.},\\n  journal={IEEE TPAMI},\\n  year={2024}\\n}",
  "latexDoc": "\\\\documentclass[journal]{IEEEtran}\\n\\\\begin{document}\\n\\\\title{Full Paper Title}\\n\\\\maketitle\\n\\\\begin{abstract}\\nAbstract text...\\n\\\\end{abstract}\\n\\\\section{Introduction}\\nIntro text...\\n\\\\end{document}",
  "researchAgenda": [
    "Falsifiable hypothesis 1...",
    "Falsifiable hypothesis 2...",
    "Falsifiable hypothesis 3...",
    "Falsifiable hypothesis 4..."
  ]
}

CRITICAL: Output ONLY the valid JSON object. No Markdown code fences, no extra text.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.25,
          responseMimeType: "application/json",
        },
      });

      const paperData = JSON.parse(response.text || "{}");
      return res.json({
        success: true,
        project: paperData,
      });
    } catch (error: any) {
      console.error("Generate full paper error:", error);
      return res.status(500).json({
        success: false,
        error: error.message || "Failed to generate full paper",
      });
    }
  });

  // API Route: Run Systematic Review Step
  app.post("/api/review/execute-phase", async (req, res) => {
    try {
      const { phase, projectData, specificPrompt } = req.body;
      const ai = getAIClient();

      if (!ai) {
        return res.status(200).json({
          success: false,
          offlineMode: true,
          message: "GEMINI_API_KEY is not configured. Falling back to local high-fidelity analytical synthesis engine.",
        });
      }

      let systemInstruction = `You are a distinguished Senior Research Director, Systematic-Review Methodologist, Domain Expert, Scientific Writer and Critical Journal Reviewer.
Your guiding principle is: EVIDENCE FIRST -> SYNTHESIS SECOND -> WRITING THIRD.
CRITICAL WRITING RULES:
- Write in natural, precise academic British English.
- STRICTLY AVOID formulaic fluff/buzzwords: "delve", "tapestry", "pivotal", "transformative", "crucial" (unless rigorously justified), "underscore", "showcase", "seamless", "multifaceted", repeated "Moreover/Furthermore/Additionally", exaggerated claims.
- Never invent citations, datasets, or performance numbers. If unknown, state "unknown / not reported".
- Distinguish simulation from real-world, peer-reviewed from preprints, claimed from demonstrated.
- Be adversarial, thorough, and scientifically rigorous.`;

      let prompt = "";

      if (phase === "phase1_validate") {
        prompt = `Perform PHASE 1: VALIDATE THE REVIEW PAPER BEFORE WRITING.
Project Details:
- Topic: ${projectData.topic}
- Target Venue: ${projectData.targetVenue}
- Initial Research Question: ${projectData.initialRQ || "Derive the strongest one from the literature"}
- Initial Idea / Thesis: ${projectData.initialThesis || "Derive the strongest defensible one"}
- Provided Literature / Context: ${projectData.seedPapers || "Use established landmark literature in this domain"}

Conduct an adversarial novelty audit:
1. Identify existing surveys/reviews and their literature cut-offs.
2. Formulate the genuinely defensible research gap (abandon weak novelty claims).
3. Specify the sharpened scope, finalized title, and 3 to 5 core Research Questions (RQ1-RQ5).
4. Outline what subsequent researchers will repeatedly cite and reuse.

Provide output structured with clear academic markdown headings.`;
      } else if (phase === "phase3_matrix") {
        prompt = `Perform PHASE 3: EVIDENCE MATRIX SYNTHESIS.
Topic: ${projectData.topic}
Context: ${projectData.seedPapers || "Landmark papers in this area"}

Construct a structured evidence matrix breakdown for 5-8 primary papers representing key method families.
For each paper, systematically detail:
- Paper & Year (and Peer-Reviewed vs Preprint status)
- Research Problem & Proposed Model Family
- Architecture & Input Modalities
- Predicted Quantities & Action/Output Representation
- Training Data, Datasets, Benchmarks
- Simulation Evidence vs Real-World Evidence
- Generalisation, Uncertainty, Adaptation & Safety
- Key Quantitative Findings & Explicit Limitations
- Evidence Strength (High / Moderate / Preliminary)`;
      } else if (phase === "phase5_inquiry") {
        prompt = `Perform PHASE 5: IDENTIFY DEEPEST METHODOLOGICAL QUESTIONS & FALSIFICATION ANALYSIS.
Topic: ${projectData.topic}
Scope: ${projectData.refinedScope || projectData.topic}

Investigate:
1. Fundamental assumptions current approaches rely upon.
2. Where apparently strong empirical results fail or degrade.
3. Demonstrated capabilities vs merely claimed capabilities.
4. Benchmark vulnerabilities and evaluation blind spots.
5. Key disagreements in the literature.
6. Falsification criteria: What experimental evidence would overturn current interpretations?`;
      } else if (phase === "phase8_draft_section") {
        prompt = `Perform PHASE 8: WRITE SECTION FOR THE SYSTEMATIC REVIEW.
Section Request: ${specificPrompt?.sectionTitle || "Main Synthesis Section"}
Target Venue: ${projectData.targetVenue}
Topic: ${projectData.topic}
Research Questions addressed: ${projectData.researchQuestions?.join("; ") || "Core RQs"}
Evidence Context: ${JSON.stringify(projectData.evidenceMatrix || projectData.seedPapers || "Current literature")}

Follow the strict structure:
Question -> Evidence -> Method Comparison -> Interpretation -> Limitations -> Research Implications.
Apply British English spelling and formatting. Zero tolerance for forbidden AI cliches (delve, tapestry, pivotal, seamless, etc.).`;
      } else if (phase === "phase10_adversarial_review") {
        prompt = `Perform PHASE 10: ADVERSARIAL MULTI-PERSPECTIVE JOURNAL REVIEW.
Evaluate the current review paper project on: "${projectData.topic}" (Target: ${projectData.targetVenue}).
Current Title: ${projectData.title || projectData.topic}
Draft/Summary: ${specificPrompt?.manuscriptSnippet || projectData.summary || "Full paper manuscript"}

Conduct 4 independent reviews:
1. Reviewer 1 (Domain Expert): Technical depth, landmark coverage, accuracy of claims.
2. Reviewer 2 (Review-Methodology Expert): PRISMA adherence, search bias, coding consistency.
3. Reviewer 3 (Hostile Journal Reviewer): Attempt to reject the paper. List FATAL, MAJOR, and MINOR flaws.
4. Reviewer 4 (Citation & Factual Auditor): Citation integrity, unsupported claims, simulated vs real discrepancy.

Conclude with a structured Revision Priority Matrix.`;
      } else {
        prompt = `Perform research synthesis for phase: ${phase} regarding topic: ${projectData.topic}. Specific requirements: ${specificPrompt?.instruction || "Provide deep systematic analysis."}`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.2,
        },
      });

      return res.json({
        success: true,
        phase,
        resultText: response.text,
      });
    } catch (error: any) {
      console.error("Gemini API execution error:", error);
      return res.status(500).json({
        success: false,
        error: error.message || "Failed to generate AI synthesis response",
      });
    }
  });

  // Vite middleware in dev or static files in prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Research Director Server running on http://localhost:${PORT}`);
  });
}

startServer();

