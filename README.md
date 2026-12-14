# Paper Radar

**An AI-assisted research workspace for discovering review topics, organising scientific evidence and developing systematic-review manuscripts.**

Paper Radar (called *Research Director* in the interface) brings topic discovery, literature planning, evidence comparison, critical appraisal and manuscript preparation into a single browser-based workspace. It is designed particularly for fast-moving research areas such as Physical AI, robotics, embodied intelligence, computer vision and large language models, while supporting custom research topics.

> **Status:** Research prototype. The interface and example workflows are implemented, but live literature retrieval, independent evidence verification and end-to-end AI integration are not yet validated. Treat generated and example research content as illustrative until checked against primary sources.

## Why Paper Radar?

A useful review paper starts with a defensible research question and a traceable evidence base. Paper Radar provides a structured environment for examining the research gap, comparing methods, challenging empirical claims and planning a manuscript before writing it.

Its design principle is **evidence first → synthesis second → writing third**.

## Core capabilities

- **Research topic radar:** curated topics and Gemini-assisted topic suggestions, including proposed research questions, novelty gaps and target venues.
- **Review planning:** scope definition, existing-review comparison and adversarial novelty assessment.
- **PRISMA-style corpus workspace:** search-query families, screening-flow visualisation, exclusion summaries and a filterable literature table.
- **Comparative evidence matrix:** structured comparison of architectures, modalities, datasets, benchmarks, generalisation, uncertainty, safety, deployment constraints and reported limitations.
- **Methodological analysis:** taxonomy development, assumption checking, claimed versus demonstrated capabilities, benchmark blind spots and falsification criteria.
- **Scientific writing:** manuscript blueprint, section drafting interface and a rule-based terminology and word-count audit.
- **Adversarial review:** four simulated reviewer perspectives, with a revision-priority matrix.
- **Research deliverables:** Markdown manuscript, CSV evidence matrix, BibTeX references and LaTeX source exports.

## Research workflow

The interface groups twelve conceptual phases into nine workspaces.

| Phase | Workspace | Intended output |
| --- | --- | --- |
| 1 | Validation and gap identification | Refined scope, research questions and novelty assessment |
| 2 | Corpus and PRISMA | Search strategy, screening summary and literature records |
| 3 | Evidence matrix | Comparable study characteristics and empirical findings |
| 4 | Taxonomy | Method families, definitions and classification boundaries |
| 5 | Deep methodological inquiry | Assumptions, discrepancies, stress tests and falsifiable hypotheses |
| 6–7 | Blueprint and master tables | Manuscript structure and comparative tables |
| 8–9 | Section writer and style audit | Draft sections, word counts and terminology checks |
| 10–11 | Adversarial review and revision | Simulated reviewer critiques and revision tracking |
| 12 | Deliverables | Downloadable manuscript, references, evidence matrix and research agenda |

```mermaid
flowchart TD
    A[Topic radar or custom research question] --> B[Scope and novelty assessment]
    B --> C[Corpus planning and PRISMA-style screening]
    C --> D[Comparative evidence matrix]
    D --> E[Taxonomy and critical inquiry]
    E --> F[Manuscript blueprint and drafting]
    F --> G[Simulated peer review and revision]
    G --> H[Markdown, CSV, BibTeX and LaTeX]
    G -. Revisit evidence and scope .-> D
```

This diagram describes the intended research process, not an independently verified automated systematic review.

## Explore the example topics

The repository includes two preloaded demonstration projects: **Vision-Language-Action Models in Embodied Robotics** and **Mechanistic Interpretability of Large Language Models**.

The curated topic radar also covers:

- World Action Models and physical dynamics
- Cross-embodiment transfer with vision-language-action models
- 3D Gaussian Splatting and spatial intelligence
- Humanoid whole-body control and sim-to-real reinforcement learning
- Tactile sensing and foundation representations
- Test-time computation and reasoning models

The bundled examples contain illustrative research content, not a validated literature corpus.

## Quick start

### Requirements

- Node.js (22 recommended) and npm
- A Gemini API key for optional online AI features
- Internet access for Gemini requests

```bash
git clone https://github.com/aaflakiyan/Paper-radar.git
cd Paper-radar
npm install
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp` if needed.

To enable AI requests, set your Gemini API key in the local `.env` file:

```dotenv
GEMINI_API_KEY=your_gemini_api_key
APP_URL=http://localhost:3000
```

The server reads `GEMINI_API_KEY`; `APP_URL` is included in the environment template for hosted configurations and is not required by the current local server. Never commit your API key or `.env` file.

Start the application:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The Express server serves the React interface through Vite middleware in development.

Without an API key, the interface can display the bundled example projects and curated topics. This is a demonstration mode, not a local language model or an offline literature-search engine.

### How to use the workspace

1. Explore the default example project to understand the review structure.
2. Open the topic radar or create a custom project with your topic, target venue, research question, thesis and seed literature.
3. Work through the review phases, replacing illustrative material with independently verified evidence as part of your research workflow.
4. Compare findings and distinguish simulation results from physical experiments, preprints from peer-reviewed studies, and claims from demonstrated results.
5. Use the writing and simulated-review workspaces to identify gaps and improve your draft.
6. Export the relevant files and verify them before external use or submission.

### Build and run

```bash
npm run lint
npm run build
NODE_ENV=production npm start
```

For Windows PowerShell, set the environment variable with `$env:NODE_ENV = "production"` before running `npm start`.

The lint script invokes the TypeScript compiler without emitting files. The build script bundles the Vite frontend and Express server into `dist/`. These commands are documented from the package scripts; they have not been independently executed as part of this documentation review.

## Architecture

```mermaid
flowchart LR
    U[Researcher] --> UI[React and TypeScript workspace]
    EX[Bundled examples and curated topics] --> UI
    UI --> API[Express API]
    API --> GEM[Google Gemini API]
    UI --> EXP[Browser-based file exports]
```

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite |
| Styling and interaction | Tailwind CSS 4, Lucide React, Motion |
| Backend | Node.js, Express |
| AI integration | Google GenAI SDK; server-side Gemini calls |
| Data | Typed in-memory project state and bundled example datasets |
| Export | Browser-generated Markdown, CSV, BibTeX and LaTeX files |

The backend currently requests the model identifier `gemini-3.7-flash`. Model availability has not been verified; if requests fail because the model is unavailable, check the models accessible to your Gemini account and update the server configuration accordingly.

### API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Server status and API-key configuration check |
| POST | `/api/review/discover-topics` | Generate topic suggestions from a domain and custom keywords |
| POST | `/api/review/execute-phase` | Request phase-specific research synthesis |
| POST | `/api/review/generate-full-paper` | Request a structured draft review package |

The health endpoint checks whether a key is configured, not whether the Gemini API can successfully execute a request.

## Repository structure

```text
Paper-radar/
├── server.ts                  # Express server and Gemini prompts
├── src/
│   ├── App.tsx                 # Project state and application workflow
│   ├── components/            # Review phases, topic radar and project setup
│   ├── data/
│   │   ├── exemplarProjects.ts # Demonstration review projects
│   │   └── trendingTopics.ts   # Curated research-topic suggestions
│   ├── types.ts                # Review project and evidence schemas
│   └── utils/helpers.ts        # Style checks, CSV and file export
├── .env.example                # Environment configuration template
├── package.json                # Dependencies and commands
└── vite.config.ts              # Frontend build configuration
```

## Scientific integrity and current limitations

Paper Radar is a research assistant prototype, not an automated source of scientific truth.

- No live scholarly database retrieval, DOI resolution, full-text ingestion or independent citation verification is implemented in the current server. Topic suggestions are generated from prompts or curated data, not a live bibliometric scan.
- Example projects and topic-based scaffolds include illustrative screening counts, references, evidence statements and performance metrics. AI-generated projects can contain inaccurate or invented research data. Do not report these as observed results.
- PRISMA-style displays do not establish PRISMA 2020 compliance. Record actual search dates, databases, eligibility decisions, deduplication and screening counts independently.
- The four reviewer perspectives are simulated by an AI model or demonstration data; they are not independent expert peer review. Venue suggestions, impact projections and acceptance scores are not reliable forecasts.
- Phase execution currently has mismatched frontend/backend request and response fields (`projectContext` versus `projectData`, and `result` versus `resultText`). Full-project generation also returns a shape that does not match the nested `SystematicReviewProject` interface. Online phase updates and complete manuscript generation therefore need integration work before reliable use.
- Project state is held in memory; there is no persistent database or project recovery workflow. Export work before refreshing the page.
- There is no authentication or rate limiting in the current server. Keep the prototype local or behind appropriate access controls; do not expose a server with a live API key publicly without securing its endpoints. AI requests send project context to Gemini; do not submit confidential material without appropriate authorisation.

The evidence matrix is labelled as a 25-column matrix in the interface; the CSV exporter currently writes 26 named fields.

## Development priorities

The following are proposed improvements, not existing capabilities:

- Connect scholarly sources such as OpenAlex, Crossref, Semantic Scholar, arXiv and PubMed.
- Import bibliographic records and implement deduplication, eligibility screening and reproducible search logs.
- Link extracted findings to verified source passages, tables and identifiers.
- Align API contracts with the typed project schema, validate model responses and make failures explicit.
- Add persistent projects, evidence provenance, human review checkpoints and automated tests.
- Add secure deployment configuration, configurable AI models and usage controls.

## Contributing

Issues and pull requests are welcome where repository access permits. Changes involving research data should distinguish verified sources from examples and avoid inventing bibliographic or empirical information.

## Author and licence

Developed by [Ali Aflakian](https://github.com/aaflakiyan).

No licence file is currently included in the repository. Do not assume open-source redistribution rights until a licence has been added.
