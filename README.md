# Glassline

Glassline is a desktop interview-practice application adapted from Open-Cluely. It helps users practise answering questions, review structured feedback, and continue the workflow from supported coding agents through MCP.

Choose a domain, answer a question in writing, and receive feedback with suggestions for a stronger response. Glassline can use a configured AI provider or fall back to a local question bank and a basic heuristic when a provider is unavailable.

## Practice workflow

```mermaid
flowchart TD
    A[Choose a practice domain] --> B[Ask a question]
    B --> C[Write an answer]
    C --> D[Get coaching feedback]
    D --> E[Review and try again]
    E --> B
```

In the desktop app, select a domain and click **Ask Question**. Enter your response, then use **Coach & Plan** or submit it through the composer. Feedback includes a score, strengths and gaps, a model response, and an improvement plan. Available domains include coding, system design, behavioral, CS concepts and mixed practice.

A configured AI provider generates questions and feedback from prompts. Without one, Glassline uses a local question bank and offline feedback. The offline score is based on response length and keyword signals: **it does not determine whether the answer is correct or relevant**. AI-generated feedback can also be wrong and should be reviewed critically.

## How it fits together

```mermaid
flowchart TD
    UI[Electron desktop interface] <--> IPC[Main process and IPC]
    IPC <--> Practice[Interview practice service]
    Practice --> Provider[Configured AI provider]
    Practice --> Offline[Offline questions and heuristic]
    Agent[Coding agent] <--> MCP[MCP server]
    MCP <--> Bridge[Local companion API]
    Bridge <--> IPC
    MCP -.-> Practice
```

The desktop renderer communicates with the Electron main process through IPC. The practice service selects a configured AI adapter or the offline fallback. Coding agents can connect to the MCP server; when the desktop companion is available, the server can use its local API to work with the active session. The MCP server can also run with a local fallback when the desktop app is closed.

Glassline includes context and session management, an agent bridge, and adapters for supported CLI agents. The mobile server also serves a LAN companion; the `/api/agent/*` endpoints are restricted to loopback connections. See the [architecture guide](docs/ARCHITECTURE.md) for implementation details.

## Quick start

**Requirements:** Node.js 20 or newer and npm. Electron requires a supported desktop environment.

```bash
git clone https://github.com/Rvin-zh/glassline.git
cd glassline/source
npm ci
npm start
```

The commands below assume you are still in `glassline/source`:

```bash
# Unit and integration tests
npm test

# Verify integration configuration and MCP handshake
npm run agents:verify

# Electron end-to-end test (requires a suitable desktop environment)
npm run test:e2e

# Start the MCP server independently
npm run mcp
```

Platform-specific instructions: [macOS](source/MAC.md) · [Fedora/Linux](source/FEDORA.md) · [build instructions](source/BUILD_INSTRUCTIONS.md).

## AI and agent connections

Configure a supported provider in the application for AI-generated responses. The codebase includes Gemini and Portkey adapters, plus adapters for supported local CLI agents. Provider availability and credentials determine which features are available; the offline fallback remains a limited heuristic.

| Agent | Project configuration |
| --- | --- |
| Cursor | [`.cursor/mcp.json`](.cursor/mcp.json) |
| Claude Code | [`.mcp.json`](.mcp.json) |
| Antigravity | [`integrations/antigravity/`](integrations/antigravity/) |
| OpenAI Codex | [`integrations/codex/config.toml`](integrations/codex/config.toml) |

To regenerate integration configuration, run `npm run agents:setup` from `source/`. The [agent integration guide](docs/AGENT_INTEGRATIONS.md) covers setup and supported tools. The [API and MCP reference](docs/API_AND_MCP_REFERENCE.md) describes the interfaces.

## Evaluation and limitations

The repository includes a small, separate [synthetic evaluation pilot](docs/EVALUATION_PILOT_RESULTS.md). It compares the existing offline heuristic with an experimental lexical scorer on 12 deliberately constructed examples involving generic padding, paraphrases and negation. Both approaches have important failure cases. The experimental scorer is **not connected to the production app**; the pilot does not establish real-world accuracy or fairness.

To reproduce the pilot from the repository root:

```bash
node source/research/evaluation/benchmark.js
node --test source/test/trustworthy*.test.js
```

## Data and storage

Glassline can store settings, pinned context and interview-session information locally. Sensitive text uses Electron's `safeStorage` when encryption is available. If it is unavailable or encryption fails, the current implementation warns and can store that text in plaintext; enable an appropriate OS keyring and check the app's environment before relying on at-rest encryption. Configured providers receive the information included in their prompts.

## Project layout

| Path | Purpose |
| --- | --- |
| [`source/src/windows/assistant/`](source/src/windows/assistant/) | Desktop interface and renderer |
| [`source/src/main-process/`](source/src/main-process/) | Electron application, IPC and companion server |
| [`source/src/services/ai/interview-practice.js`](source/src/services/ai/interview-practice.js) | Practice questions, prompts and offline feedback |
| [`source/src/mcp/`](source/src/mcp/) | MCP server |
| [`source/research/evaluation/`](source/research/evaluation/) | Isolated scoring pilot |
| [`source/test/`](source/test/) | Automated tests |
| [`integrations/`](integrations/) | Agent configuration templates |

For more detail, see the [practice guide](docs/INTERVIEW_PRACTICE_GUIDE.md), [architecture guide](docs/ARCHITECTURE.md), and [source runbook](source/README.md).

## Provenance

Glassline is adapted from Open-Cluely. Review the upstream project's license and this repository's licensing information before redistributing or incorporating the code.
