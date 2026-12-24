/**
 * 支払い確認サーバー(workers/premium/)との通信と、購入済みトークンの保存。
 * サーバーの URL などはビルド時の環境変数で渡す(秘密の値は含まない):
 *   VITE_PREMIUM_API_URL   サーバーの URL。空なら販売なし(全章を無料で表示)
 *   VITE_PAYPAL_CLIENT_ID  PayPal の公開用 Client ID
 *   VITE_PREMIUM_PRICE_JPY 表示用の価格(実際の金額はサーバーの PRICE_JPY で決まる)
 */
import { profileHash } from './premiumProfile.js';

export const PREMIUM_API_URL = (import.meta.env?.VITE_PREMIUM_API_URL || '').replace(/\/+$/, '');
export const PAYPAL_CLIENT_ID = import.meta.env?.VITE_PAYPAL_CLIENT_ID || '';
export const PREMIUM_PRICE_JPY = import.meta.env?.VITE_PREMIUM_PRICE_JPY || '';

const TOKENS_KEY = 'cosmic-id-premium-tokens-v2';
const chapterCache = new Map();

function readTokens() {
  try {
    return JSON.parse(localStorage.getItem(TOKENS_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

/**
 * サーバーが署名したトークンだけを保存する。解放の判定は毎回サーバーが署名を確かめる
 * (端末側の保存値だけで解放しない — AGENTS.md の方針)。
 */
function saveToken(ph, token) {
  const all = readTokens();
  all[ph] = token;
  try {
    localStorage.setItem(TOKENS_KEY, JSON.stringify(all));
  } catch { /* private browsing */ }
}

export async function getSavedToken(profile) {
  return readTokens()[await profileHash(profile)] ?? null;
}

async function post(path, body) {
  const res = await fetch(`${PREMIUM_API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `http_${res.status}`);
  return data;
}

export async function createOrder(profile) {
  return (await post('/order', { profile })).id;
}

export async function captureOrder(orderID, profile) {
  const { token, captureId } = await post('/capture', { orderID, profile });
  saveToken(await profileHash(profile), token);
  return captureId;
}

export async function restorePurchase(captureId, profile) {
  const { token } = await post('/restore', { captureId, profile });
  saveToken(await profileHash(profile), token);
}

/** トークンがあれば有料章(全カード分)を取得する。なければ null。 */
export async function fetchPaidChapters(profile, locale) {
  const token = await getSavedToken(profile);
  if (!token) return null;
  const key = `${await profileHash(profile)}|${locale}|${profile.nameRoman ?? ''}`;
  if (!chapterCache.has(key)) {
    const p = post('/chapters', { token, profile, locale }).then(r => r.chapters);
    chapterCache.set(key, p);
    p.catch(() => chapterCache.delete(key));
  }
  return chapterCache.get(key);
}

let sdkPromise = null;

/** PayPal JS SDK を必要になった時だけ読み込む。 */
export function loadPayPalSdk() {
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      const params = new URLSearchParams({
        'client-id': PAYPAL_CLIENT_ID, currency: 'JPY', intent: 'capture', components: 'buttons'
      });
      s.src = `https://www.paypal.com/sdk/js?${params}`;
      s.async = true;
      s.onload = () => resolve(window.paypal);
      s.onerror = () => { sdkPromise = null; reject(new Error('paypal_sdk')); };
      document.head.appendChild(s);
    });
  }
  return sdkPromise;
}
