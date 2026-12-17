# 🛡️ CyberSentinel AI

### Memory-Driven Multi-Agent Cybersecurity Intelligence

CyberSentinel AI is an intelligent cybersecurity investigation platform that combines multi-agent orchestration, persistent AI memory, and evidence-grounded reasoning to investigate synthetic login threats.

Unlike conventional rule-based detection systems, CyberSentinel AI is designed to leverage historical context, analyst feedback, and memory-assisted reasoning to support informed security decisions.

**Detect. Remember. Investigate. Explain.**

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite&logoColor=white)
![Hindsight](https://img.shields.io/badge/Hindsight-AI%20Memory-8B5CF6)
![Groq](https://img.shields.io/badge/Groq-AI%20Inference-F55036)
![Band AI](https://img.shields.io/badge/Band%20AI-Agent%20Integration-111827)
![Status](https://img.shields.io/badge/Status-Active%20Development-success)

---

## Overview

Traditional cybersecurity systems often evaluate security events independently, limiting their ability to incorporate previous investigations and analyst corrections.

CyberSentinel AI explores a memory-driven approach to cybersecurity by combining three specialized AI agents with persistent investigation context.

The platform demonstrates how historical memory, contextual reasoning, and human feedback can support synthetic threat investigations.

### Core Objectives

- Detect suspicious login behavior through profile-deviation analysis.
- Retrieve relevant historical investigation context.
- Generate evidence-grounded security explanations.
- Incorporate analyst feedback into persistent memory.
- Evaluate the impact of memory-assisted investigations.
- Maintain transparency, accountability, and human oversight.

---

## Multi-Agent Architecture

CyberSentinel AI consists of three specialized agents, each responsible for a distinct stage of the investigation pipeline.

| Agent | Role | Responsibility |
|---|---|---|
| **Sentinel** | Threat Detection | Evaluates login behavior and calculates profile-deviation scores. |
| **Cortex** | Memory Intelligence | Retrieves historical context and performs memory-assisted reasoning using Hindsight. |
| **Guardian** | Security Decision Support | Generates evidence-grounded explanations and advisory recommendations using Groq. |

### Investigation Workflow

```mermaid
flowchart TD
    A[Synthetic Login Event] --> B[FastAPI Backend]
    B --> C[Sentinel Agent]
    C --> D[Cortex Agent]
    E[(Hindsight Memory Bank)] <--> D
    D --> F[Guardian Agent]
    G[Groq Inference] --> F
    F --> H[Investigation Results]
    H --> I[(SQLite Database)]
    H --> J[React Dashboard]
    J --> K[Analyst Feedback]
    K --> E
```

Each agent contributes to a structured investigation process, combining behavioral analysis, historical intelligence, and contextual explanations.

---

## Key Features

### Multi-Agent Threat Investigation

- Specialized Sentinel, Cortex, and Guardian agents.
- Profile-deviation-based login risk scoring.
- Context-aware investigation pipeline.
- Evidence-grounded security explanations.
- Advisory actions designed for human review.

### Persistent AI Memory

Powered by Hindsight, CyberSentinel AI supports:

- Historical memory retrieval using `recall`.
- Contextual reasoning using `reflect`.
- Analyst feedback storage using `retain`.
- Shared memory across investigations.
- Explicit correction records.
- Outdated-memory identification through recorded feedback.

### Interactive Security Dashboard

A five-page dashboard built with modern frontend technologies provides:

- Synthetic security event visualization.
- Investigation results and supporting evidence.
- Interactive charts and security metrics.
- Memory-assisted investigation comparisons.
- Investigation latency measurements.
- Analyst feedback capabilities.

### Memory Impact Evaluation

CyberSentinel AI supports same-event comparisons between memory-enabled and memory-disabled investigations.

This enables evaluation of:

- Historical context utilization.
- Investigation outcomes.
- Generated explanations.
- Individual agent latency.
- End-to-end investigation latency.

### Synthetic Benchmarking

- 50 deterministic synthetic login events.
- Separate verified benchmark outcomes.
- Reproducible evaluation fixtures.
- Persisted investigation results.
- Metrics calculated from actual recorded runs.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Data Visualization | Recharts |
| Icons | Lucide |
| Backend | Python, FastAPI |
| Database | SQLite |
| AI Memory | Hindsight |
| AI Inference | Groq |
| Agent Integration | Band SDK |
| Testing | Pytest |
| API Documentation | OpenAPI / Swagger UI |

---

## Hindsight Integration

Hindsight serves as the persistent memory layer of CyberSentinel AI.

Rather than treating every security investigation as an isolated event, Cortex retrieves relevant historical context to support subsequent investigations.

| Memory Operation | Purpose |
|---|---|
| `recall` | Retrieves relevant historical memories. |
| `reflect` | Performs reasoning using stored contextual information. |
| `retain` | Stores analyst feedback and investigation-related corrections. |

The shared memory bank supports an investigation workflow that can incorporate previous observations and analyst feedback without requiring model retraining.

For additional implementation details, see the [Hindsight Integration Documentation](docs/hindsight_integration.md).

---

## Band AI Integration

CyberSentinel AI includes an optional Band SDK runtime worker that extends its investigation capabilities into the Band environment.

The worker enables an agent to investigate synthetic login events shared through Band, providing an additional interface for collaborative cybersecurity investigation.

### Band AI Desktop Usage

Band AI Desktop usage is documented separately from the programmatic Band SDK integration.

**Development usage:** [Replace this sentence with the team's actual experience using Band AI Desktop.]

The Desktop application and SDK runtime serve distinct purposes within the project. Desktop usage relates to the team's development or demonstration activities, while the optional SDK worker provides programmatic agent integration.

For implementation details and runtime configuration, see the [Band Runtime and Desktop Documentation](docs/band_usage.md).

---

## Getting Started

### Prerequisites

Ensure the following requirements are installed and configured:

- Python 3.10 or later.
- Python 3.11–3.13 for the optional Band SDK worker.
- Node.js 20 or later.
- npm.
- Groq API key.
- Hindsight API key.
- Hindsight API URL.
- Hindsight memory bank ID.

### 1. Environment Setup

From the repository root, execute the following commands in PowerShell:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }

python -m venv .venv

.\.venv\Scripts\python.exe -m pip install -r requirements.txt

Set-Location frontend
npm install
Set-Location ..
```

### 2. Configure Environment Variables

Update the `.env` file with your provider credentials.

```env
GROQ_API_KEY=your_groq_api_key

HINDSIGHT_API_KEY=your_hindsight_api_key
HINDSIGHT_API_URL=your_hindsight_api_url
HINDSIGHT_BANK_ID=your_hindsight_bank_id
```

`DATABASE_URL` defaults to the local SQLite database.

> **Security Notice:** Never commit API keys or environment credentials to version control. Provider credentials are accessed exclusively by the backend and must not be exposed through frontend environment variables.

### 3. Verify Provider Connectivity

Before launching the application, verify connectivity to the configured AI providers.

```powershell
.\.venv\Scripts\python.exe -m backend.services.provider_probe
```

The provider probe:

- Executes a small Groq completion request.
- Performs a read-only Hindsight recall operation.
- Validates required provider configuration.
- Identifies missing settings or connectivity failures.
- Does not create or modify Hindsight memories.

---

## Running the Application

### Start the Backend

Open a terminal in the repository root:

```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

### Start the Frontend

Open a second terminal:

```powershell
Set-Location frontend
npm run dev
```

### Application Endpoints

| Service | Local URL |
|---|---|
| Frontend Dashboard | `http://127.0.0.1:5173` |
| FastAPI Backend | `http://127.0.0.1:8000` |
| Interactive API Documentation | `http://127.0.0.1:8000/docs` |

On initial startup, the SQLite database is initialized and seeded using the checked-in synthetic event fixtures.

---

## Testing and Validation

### Backend Tests

```powershell
.\.venv\Scripts\python.exe -m pytest backend\tests -q
```

### Frontend Production Build

```powershell
Set-Location frontend
npm run build
```

### Dependency Security Audit

```powershell
npm audit --omit=dev
```

Automated tests use deterministic synthetic fixtures and mocked AI providers to support reproducible validation.

Live provider connectivity is verified separately using the provider probe.

Investigation latency and dashboard metrics are calculated from persisted investigation runs rather than hardcoded benchmark values.

---

## Evaluation and Observability

CyberSentinel AI incorporates measurable evaluation mechanisms to support transparent analysis of its investigation pipeline.

| Metric | Description |
|---|---|
| Agent Latency | Execution time of each specialized agent. |
| End-to-End Latency | Total investigation processing time. |
| Memory-On Investigation | Investigation performed with historical memory enabled. |
| Memory-Off Investigation | Investigation performed without historical memory assistance. |
| Benchmark Outcomes | Comparison against separately verified synthetic outcomes. |
| Analyst Feedback | Human-provided corrections and investigation feedback. |

The evaluation framework is designed to help assess the practical contribution of persistent memory to AI-assisted cybersecurity investigations.

---

## Responsible AI and Security

CyberSentinel AI is developed as a controlled cybersecurity research and demonstration platform.

The project follows these principles:

- Processes synthetic login events exclusively.
- Maintains human oversight of security recommendations.
- Generates advisory actions rather than autonomous enforcement.
- Does not implement automatic account blocking.
- Does not perform live attack simulations.
- Supports explicit analyst corrections.
- Separates provider credentials from frontend code.
- Encourages evidence-grounded and transparent AI reasoning.

CyberSentinel AI is not intended to replace production security infrastructure or professional security analysts.

---

## Project Documentation

| Document | Description |
|---|---|
| [Implementation Plan](docs/implementation_plan.md) | Project planning and implementation strategy. |
| [Architecture and API](docs/architecture.md) | System architecture and API design. |
| [Hindsight Integration](docs/hindsight_integration.md) | Persistent memory implementation. |
| [Band Runtime and Desktop](docs/band_usage.md) | Band SDK integration and Desktop usage. |
| [Demo Script](docs/demo_script.md) | Project demonstration workflow. |

---

## Project Vision

CyberSentinel AI explores the intersection of cybersecurity, multi-agent artificial intelligence, and persistent machine memory.

The long-term vision is to investigate how AI-assisted security systems can incorporate historical experience, adapt through analyst feedback, and deliver transparent, context-aware security intelligence.

The project prioritizes measurable performance, responsible AI development, modular architecture, and human-centered security decisions.

---

## Acknowledgements

CyberSentinel AI is built using technologies and developer ecosystems including:

- Hindsight — Persistent AI memory and contextual reasoning.
- Groq — AI inference and explanation generation.
- Band AI — Optional agent runtime integration.
- FastAPI — Backend API framework.
- React — Interactive frontend development.
- SQLite — Persistent local data storage.

---

<div align="center">

### CyberSentinel AI

**Detect intelligently. Remember contextually. Investigate responsibly.**

Built at the intersection of Artificial Intelligence, Cybersecurity, and Software Engineering.

</div>