# Architecture

1. Source text is split into 100-word windows with 20-word overlap.
2. Transformers.js loads the quantized MiniLM encoder; mean pooling and L2 normalization produce 384-dimensional vectors.
3. Cosine similarity ranks passages; the top four are sent to the server alongside the request.
4. Server validates size, applies best-effort rate limiting and invokes the configured Groq model with a grounded system prompt.
5. The browser displays the answer and ranked excerpts without rendering unsafe HTML.

The vector index is ephemeral and runs locally. For persistent multi-user storage, migrate to PostgreSQL pgvector, separate user collections, and enable row-level access policies. The demo makes no automated hiring decisions; career suggestions are for the applicant.

Data flow: only selected passages and query go to the Groq API. Do not include personal or confidential data. API credentials remain in Vercel environment variables. No key is bundled in the UI.
