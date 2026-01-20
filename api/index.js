const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Supabase env vars are missing');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/profiles', async (req, res) => {
  console.log('POST /profiles body:', req.body);
  try {
    const { telegram_id, goal, about, tags } = req.body;

    const { data, error } = await supabase
      .from('profiles')
      .insert([
        {
          telegram_id,
          goal,
          about,
          tags,
        },
      ])
      .select();

    if (error) {
      console.error('Supabase insert error:', error);
      return res.status(500).json({ ok: false, error: error.message });
    }

    console.log('Новый профиль сохранён в Supabase:', data);
    return res.status(201).json({ ok: true, profile: data[0] });
  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({ ok: false, error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`API сервер запущен на http://localhost:${PORT}`);
});
