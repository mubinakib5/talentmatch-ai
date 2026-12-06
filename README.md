# TalentMatch AI

Career coaching built as an interactive AI assistant.

[Live demo](https://talentmatch-ai-nine.vercel.app) · [Architecture](ARCHITECTURE.md)

## Overview

Review your own experience against job descriptions and identify skill gaps, strengths, and practical next steps.

The application combines a lightweight, responsive chat experience with retrieval-augmented generation (RAG). It is a portfolio prototype designed for sample or de-identified data, not a production service.

## Features

- Multi-turn chat with locally saved conversation history and deletion
- Collapsible sidebar, accessible controls, mobile layout and custom SVG branding
- Editable per-chat text sources and built-in fictional examples
- In-browser semantic search, source citations and expandable evidence
- Auto and Fast assistant options; model credentials remain server-side

## Technology

| Layer | Implementation |
| --- | --- |
| UI | HTML, CSS, JavaScript (ES modules) |
| Embeddings | Transformers.js 2.17.2, Xenova/all-MiniLM-L6-v2 (384 dimensions) |
| Retrieval | Overlapping chunks, normalized vectors, cosine similarity, top four |
| Generation | Groq Chat Completions API |
| Deployment | Vercel serverless functions |
| Storage | Browser localStorage, ephemeral in-memory retrieval index |

## Architecture

```text
Chat input + local sources
    -> chunking and MiniLM embeddings
    -> cosine similarity ranking
    -> serverless /api/answer
    -> Groq generation
    -> answer and source references
```

The first query downloads the embedding model. The browser sends the selected passages and current query (with up to two previous user messages) to the API. Chat history and user-added sources are saved in the browser, not on a backend database.

## Getting started

Requirements: Node.js 22+, a Groq API key and an internet connection.

```bash
git clone https://github.com/mubinakib5/talentmatch-ai.git
cd talentmatch-ai
cp .env.example .env.local
npm test
npx vercel dev
```

Set `GROQ_API_KEY` in `.env.local` before starting development. Do not commit secrets.

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| GROQ_API_KEY | Yes | Server-side Groq credential |
| GROQ_MODEL | No | Model used by Auto; falls back to openai/gpt-oss-20b |

Fast uses openai/gpt-oss-20b with low reasoning effort and a smaller completion budget. Auto uses the configured model and a larger completion budget.

## Project structure

```text
index.html          Application shell
style.css           Responsive interface
app.js              Chat, history and retrieval orchestration
dataset.js          Sample sources and application configuration
engine.js           Chunking and ranking utilities
api/answer.js       Server-side generation endpoint
icon.svg            Brand icon and favicon
illustration.svg    Welcome illustration
test/               Retrieval unit tests
```

## Verification

Run `npm test` to verify chunk overlap, cosine similarity, zero vectors and ranking. For manual verification, open the demo, try a sample message, inspect sources, start a new chat, switch conversations, reload and delete a chat.

## Deployment

Import the repository into Vercel as an Other framework project, configure the environment variables above and deploy from the main branch.

## Privacy and limitations

- Do not submit confidential or personal data. Selected passages and queries are sent to the generation provider.
- Local browser data persists until chats are deleted or site storage is cleared.
- Similarity scores are not confidence estimates. Generated answers require human verification.
- This prototype uses an ephemeral index and best-effort per-instance API rate limiting. Production use requires authentication, durable limits, monitoring and evaluation.

## Author

[Abdullah Al Mubin](https://github.com/mubinakib5)

