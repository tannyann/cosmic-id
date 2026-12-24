/**
 * 支払い確認サーバーの純粋な部品(テストしやすいように worker.mjs から分けている)。
 * トークンの署名・検証、PayPal の支払い結果の確認、有料章の本文の組み立て。
 */

const enc = new TextEncoder();

function b64url(bytes) {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(str) {
  const s = str.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(s + '='.repeat((4 - (s.length % 4)) % 4));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

function sameBytes(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

/**
 * 購入済みトークンを作る。中身は { ph: profileHash, cid: captureId, iat }。
 * 秘密鍵(TOKEN_SECRET)はサーバーにだけ置く。
 */
export async function signToken(payload, secret) {
  if (!secret) throw new Error('TOKEN_SECRET is not set');
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const sig = b64url(await hmac(secret, body));
  return `${body}.${sig}`;
}

/** 署名が正しければ中身を返す。改ざん・形式違いは null。 */
export async function verifyToken(token, secret) {
  if (!secret || typeof token !== 'string') return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  try {
    const expected = await hmac(secret, body);
    if (!sameBytes(expected, fromB64url(sig))) return null;
    return JSON.parse(new TextDecoder().decode(fromB64url(body)));
  } catch {
    return null;
  }
}

/**
 * PayPal の capture 1 件(注文の capture 結果の中、または GET /v2/payments/captures/{id})を確かめる。
 * 金額・通貨・状態・購入者の名前と生年月日(custom_id)がすべて合うときだけ ok。
 */
export function checkCapture(capture, { priceJpy, profileHash }) {
  if (!capture || typeof capture !== 'object') return { ok: false, reason: 'no_capture' };
  if (capture.status !== 'COMPLETED') return { ok: false, reason: 'not_completed' };
  const amount = capture.amount ?? {};
  if (amount.currency_code !== 'JPY') return { ok: false, reason: 'currency' };
  if (Number(amount.value) !== Number(priceJpy)) return { ok: false, reason: 'amount' };
  if (capture.custom_id !== profileHash) return { ok: false, reason: 'profile' };
  return { ok: true, captureId: capture.id };
}

/** 注文の capture 結果から capture 1 件を取り出す。 */
export function firstCapture(orderCaptureResult) {
  const unit = orderCaptureResult?.purchase_units?.[0];
  const cap = unit?.payments?.captures?.[0];
  if (!cap) return null;
  // capture 側に custom_id が無い応答に備えて、注文側の値で補う
  return { ...cap, custom_id: cap.custom_id ?? unit?.custom_id };
}

/** 有料章の本文を ctx で組み立てる(関数の章を文字列にする)。 */
export function renderPaidChapters(paid, ctx) {
  const out = {};
  for (const [card, chapters] of Object.entries(paid)) {
    out[card] = chapters.map(ch => ({
      title: typeof ch.title === 'function' ? ch.title(ctx) : ch.title,
      body: typeof ch.body === 'function' ? ch.body(ctx) : ch.body
    }));
  }
  return out;
}
