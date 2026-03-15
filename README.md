# PumpPilot Simulator

A gas station simulator where an AI shift manager gives live actions during operational chaos.

## What it does
- Simulates fuel stock, customer mood, and incidents
- Calls OpenRouter in-app to generate a tactical action plan
- Shows risk level + operator announcement for the current shift

## How to Run (from zero)
1. Prerequisites: Node.js 20+, an OpenRouter API key.
2. `git clone <repo-url>`
3. `cd pumppilot-simulator`
4. `npm install`
5. Set env vars:
   - `OPENROUTER_API_KEY=...`
   - `OPENROUTER_BASE_URL=https://openrouter.ai/api/v1`
   - `OPENROUTER_MODEL=meta-llama/llama-3.3-8b-instruct:free`
6. `npm start`
7. Open `http://localhost:8080`

## Limitations / known gaps
- Single-player simulation only
- No persistent game state
- No auth or anti-abuse guardrails on the demo endpoint yet
