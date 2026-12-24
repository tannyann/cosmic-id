/**
 * COSMIC ID の買い切り(宇宙の取扱説明書)の支払い確認サーバー。Cloudflare Workers で動かす。
 *
 * - POST /order    { profile }                → PayPal の注文を作る(金額はサーバーの PRICE_JPY)
 * - POST /capture  { orderID, profile }       → 支払いを確定・確認し、購入済みトークンを返す
 * - POST /restore  { captureId, profile }     → 取引ID から購入済みトークンを出し直す
 * - POST /chapters { token, profile, locale } → トークンが正しければ有料章の本文を返す
 *
 * 環境変数(秘密の値は wrangler secret put で入れ、リポジトリには書かない):
 *   PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, TOKEN_SECRET(秘密)
 *   PAYPAL_ENV('sandbox' | 'live'), PRICE_JPY, ALLOWED_ORIGIN(wrangler.toml の vars)
 * 手順は docs/PAYMENTS.md。
 */
import { normalizeProfile, profileHash } from '../../src/premiumProfile.js';
import { setLocaleSilently } from '../../src/i18n/index.js';
import { buildContext } from '../../src/buildContext.js';
import { PAID_CHAPTERS as PAID_JA } from './paid-chapters/ja.js';
import { PAID_CHAPTERS as PAID_EN } from './paid-chapters/en.js';
import {
  signToken, verifyToken, checkCapture, firstCapture, renderPaidChapters
} from './lib.mjs';

const PAYPAL_BASE = {
  sandbox: 'https://api-m.sandbox.paypal.com',
  live: 'https://api-m.paypal.com'
};

function cors(env) {
  return {
    'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function json(env, status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(env) }
  });
}

function paypalBase(env) {
  return PAYPAL_BASE[env.PAYPAL_ENV === 'live' ? 'live' : 'sandbox'];
}

async function paypalToken(env) {
  const res = await fetch(`${paypalBase(env)}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${btoa(`${env.PAYPAL_CLIENT_ID}:${env.PAYPAL_CLIENT_SECRET}`)}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });
  if (!res.ok) throw new Error(`paypal_auth_${res.status}`);
  return (await res.json()).access_token;
}

async function paypal(env, method, path, body) {
  const token = await paypalToken(env);
  const res = await fetch(`${paypalBase(env)}${path}`, {
    method,
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

async function issueToken(env, capture, ph) {
  const check = checkCapture(capture, { priceJpy: env.PRICE_JPY, profileHash: ph });
  if (!check.ok) return { error: check.reason };
  const token = await signToken({ ph, cid: check.captureId, iat: Date.now() }, env.TOKEN_SECRET);
  return { token, captureId: check.captureId };
}

async function handle(request, env) {
  const url = new URL(request.url);
  let input;
  try {
    input = await request.json();
  } catch {
    return json(env, 400, { error: 'bad_json' });
  }
  const profile = normalizeProfile(input.profile);
  if (!profile) return json(env, 400, { error: 'bad_profile' });
  const ph = await profileHash(profile);

  if (url.pathname === '/order') {
    const r = await paypal(env, 'POST', '/v2/checkout/orders', {
      intent: 'CAPTURE',
      purchase_units: [{
        amount: { currency_code: 'JPY', value: String(Number(env.PRICE_JPY)) },
        custom_id: ph,
        description: 'COSMIC ID 宇宙の取扱説明書(買い切り)'
      }]
    });
    if (!r.ok) return json(env, 502, { error: 'order_failed' });
    return json(env, 200, { id: r.data.id });
  }

  if (url.pathname === '/capture') {
    if (typeof input.orderID !== 'string' || !/^[A-Z0-9]{5,40}$/.test(input.orderID)) {
      return json(env, 400, { error: 'bad_order' });
    }
    const r = await paypal(env, 'POST', `/v2/checkout/orders/${input.orderID}/capture`, {});
    if (!r.ok) return json(env, 402, { error: 'capture_failed' });
    const out = await issueToken(env, firstCapture(r.data), ph);
    return json(env, out.error ? 402 : 200, out);
  }

  if (url.pathname === '/restore') {
    if (typeof input.captureId !== 'string' || !/^[A-Z0-9]{5,40}$/.test(input.captureId)) {
      return json(env, 400, { error: 'bad_capture' });
    }
    const r = await paypal(env, 'GET', `/v2/payments/captures/${input.captureId}`);
    if (!r.ok) return json(env, 404, { error: 'not_found' });
    const out = await issueToken(env, r.data, ph);
    return json(env, out.error ? 403 : 200, out);
  }

  if (url.pathname === '/chapters') {
    const payload = await verifyToken(input.token, env.TOKEN_SECRET);
    if (!payload || payload.ph !== ph) return json(env, 403, { error: 'bad_token' });
    const locale = input.locale === 'en' ? 'en' : 'ja';
    // 計算は同期で終わるので、ロケール切替と ctx 作成の間に他のリクエストは割り込まない
    setLocaleSilently(locale);
    const ctx = buildContext(profile.name, locale === 'ja' ? profile.nameRoman : '', profile.y, profile.m, profile.d);
    const chapters = renderPaidChapters(locale === 'en' ? PAID_EN : PAID_JA, ctx);
    return json(env, 200, { chapters });
  }

  return json(env, 404, { error: 'not_found' });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors(env) });
    if (request.method !== 'POST') return json(env, 405, { error: 'method_not_allowed' });
    try {
      return await handle(request, env);
    } catch (e) {
      return json(env, 500, { error: 'server_error' });
    }
  }
};
