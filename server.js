import express from 'express';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const port = process.env.PORT || 8080;

app.use(express.json({ limit: '1mb' }));
app.use(express.static('public'));

app.post('/api/ai-plan', async (req, res) => {
  try {
    const { fuelStock, cashOnHand, customerMood, incidents } = req.body || {};
    const model = process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.3-8b-instruct:free';
    const prompt = `You are an elite gas station shift manager. Give concise JSON only with keys: actionPlan (array of 3 short steps), riskLevel (low|medium|high), announcement (string).\nState:\n- Fuel stock: ${fuelStock}\n- Cash on hand: ${cashOnHand}\n- Customer mood: ${customerMood}\n- Incidents: ${incidents}`;

    const r = await fetch(`${process.env.OPENROUTER_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'Return valid minified JSON only.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.5
      })
    });

    if (!r.ok) {
      const t = await r.text();
      return res.status(502).json({ error: 'LLM request failed', detail: t.slice(0, 500) });
    }

    const data = await r.json();
    const content = data?.choices?.[0]?.message?.content || '{}';
    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch {
      parsed = { actionPlan: ['Stabilize queues', 'Refill premium pump', 'Offer snack combo'], riskLevel: 'medium', announcement: content };
    }
    res.json({ ok: true, model, plan: parsed });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/healthz', (_, res) => res.status(200).send('ok'));

app.listen(port, () => {
  console.log(`PumpPilot running on :${port}`);
});
