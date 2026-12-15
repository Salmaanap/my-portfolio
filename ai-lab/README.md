# AI Systems Lab

Four browser-based exploratory prototypes accompanying Mohamed Salman's portfolio. Open `index.html` in a modern browser. No installation, API key, network request, or server is required; source text remains in the browser session.

## EvidenceLens — document retrieval

Paste text or load a `.txt`/`.md` file, then query it. The app splits the document into passages and ranks them using term frequency–inverse document frequency and cosine similarity. It returns source passages and lexical relevance scores. It does not parse PDFs, call a language model, produce generated answers, or assess factual correctness. The ranking is limited to 200 passages and uploaded files to 1 MB.

## FlowDesk — operations workflow

Choose a request type and priority, enter details, and create a deterministic checklist. The approval button changes local page state only. It has no integrations, persistent storage, or authority to make changes. Add authenticated tools, an audit log, role-based approvals, persistence, and safety tests before operational use.

## ResearchCrew — agent workflow simulation

Enter a question and source notes to inspect evidence extraction, a planning checklist, and a review step. These are deterministic role simulations, not autonomous or model-backed agents; the prototype does not browse or verify source facts. Future work includes model-backed agents, controlled tools, stored traces, and evaluation.

## EdgePulse — simulated telemetry monitor

Enter numeric readings to detect outliers against a rolling median and median absolute deviation baseline. The minimum threshold is 3 units, with a threshold of `3 × 1.4826 × MAD` when larger. It uses simulated/manual data only and is not a validated safety or monitoring system. Thresholds and data collection require calibration for a real device.

## Verification and ownership

These prototypes were created with AI assistance during portfolio development. They are demonstrations, not evidence of production deployment or an independent past project. Describe your own contributions accurately when sharing publicly. Projects need real datasets, evaluation, screenshots, architectural documentation, and a hosted or repository link before being presented as production-grade.
