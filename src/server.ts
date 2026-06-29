import express from 'express';
import path from 'path';
import { MvpOrchestrator } from './mvpOrchestrator';

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json());

// Serve static checkout page
app.get('/', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'public', 'checkout.html'));
});

// Serve other static assets (if any)
app.use('/public', express.static(path.resolve(__dirname, 'public')));

app.post('/api/checkout', async (req, res) => {
  try {
    const { amountCents, currency } = req.body;
    const result = await MvpOrchestrator.checkout(Number(amountCents), currency || 'USD');
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ success: false, error: String(err?.message || err) });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}/`);
});
