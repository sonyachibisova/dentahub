import type { AiResult } from '@/features/request/RequestContext';

// Публичные значения (безопасны для клиента — ключ помечен в Supabase как
// «publishable, safe to share publicly»). Берём из .env, а если при сборке
// они не подставились — используем зашитые значения по умолчанию.
const SUPABASE_URL =
  process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://savtfxwyxrnccakqisme.supabase.co';
const ANON_KEY =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ||
  'sb_publishable_p4HvmS0M4mNNyVo12OwcBQ_zxvfnztG';

/**
 * Вызывает серверную функцию analyze (Supabase Edge Function),
 * которая обращается к нейросети через AITunnel. Ключ AI остаётся на сервере.
 */
export async function analyzeWithAI(input: {
  complaintId?: string;
  description: string;
  images: string[];
}): Promise<AiResult> {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: ANON_KEY,
      Authorization: `Bearer ${ANON_KEY}`,
    },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    throw new Error(`AI error ${res.status}`);
  }

  const data = await res.json();
  if (!data || !Array.isArray(data.findings)) {
    throw new Error('Неверный формат ответа AI');
  }
  return data as AiResult;
}
