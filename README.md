# TalentMatch AI

Compare your own resume with job requirements and get evidence-based guidance for improving it.

## Live demo

https://talentmatch-ai-nine.vercel.app

## Features
- In-browser MiniLM sentence embeddings (384 dimensions)
- Overlapping document chunks, cosine similarity, top-4 semantic retrieval
- Groq open-weight GPT-OSS generation with source-number citations
- Editable fictional sample data and responsive accessible interface

## Run locally
Requires Node 22+. Run `npm test` for retrieval tests. For development use `npx vercel dev` after adding GROQ_API_KEY to .env.local. The first query downloads the embedding model from Hugging Face; an internet connection is required.

## Deploy
Import this repository into Vercel, select Other framework, and configure GROQ_API_KEY as a production Secret. Optionally configure GROQ_MODEL. Never expose credentials to client-side code. See .env.example.

## Verification

Four automated retrieval tests cover chunk overlap, cosine similarity, zero vectors and ranking. The deployed sample flow has been manually verified through semantic retrieval and live Groq generation.

## Architecture
Browser -> chunk text -> MiniLM vectors -> cosine retrieval -> serverless API -> Groq -> answer + original evidence. No persistent user data is stored by this prototype. See ARCHITECTURE.md for tradeoffs.

## Limitations
Prototype uses an ephemeral in-memory vector index rather than a hosted database. Similarity is not confidence. Model output may be incorrect; verify the evidence. Public API has best-effort per-instance throttling; production requires durable rate limits/auth. Do not submit confidential information.
