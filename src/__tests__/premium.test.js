/**
 * 買い切り(PayPal)の支払い確認まわりのテスト。
 * PayPal への通信は fetch を差し替えて再現する(本物の PayPal には繋がない)。
 */
import './setup-locale.js';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { normalizeProfile, profileKey, profileHash } from '../premiumProfile.js';
import {
  signToken, verifyToken, checkCapture, firstCapture, renderPaidChapters
} from '../../workers/premium/lib.mjs';
import worker from '../../workers/premium/worker.mjs';
import { PAID_CHAPTERS as PAID_JA } from '../../workers/premium/paid-chapters/ja.js';
import { PAID_CHAPTERS as PAID_EN } from '../../workers/premium/paid-chapters/en.js';
import { PAID_CHAPTER_COUNTS } from '../data/paidChapterCounts.js';
import { getContent } from '../i18n/index.js';
import { buildContext } from '../buildContext.js';

const PROFILE = { name: '山田 花子', nameRoman: 'Yamada Hanako', y: 1990, m: 5, d: 15 };
const ENV = {
  PAYPAL_CLIENT_ID: 'test-id',
  PAYPAL_CLIENT_SECRET: 'test-secret',
  PAYPAL_ENV: 'sandbox',
  PRICE_JPY: '1480',
  TOKEN_SECRET: 'test-token-secret',
  ALLOWED_ORIGIN: 'https://example.test'
};

describe('premiumProfile', () => {
  it('名前の前後の空白を落とし、不正な日付は弾く', () => {
    expect(normalizeProfile({ ...PROFILE, name: '  山田 花子 ' }).name).toBe('山田 花子');
    expect(normalizeProfile({ ...PROFILE, m: 13 })).toBeNull();
    expect(normalizeProfile({ ...PROFILE, name: '' })).toBeNull();
    expect(normalizeProfile(null)).toBeNull();
  });

  it('ローマ字名は購入の結びつけに使わない', async () => {
    const a = normalizeProfile(PROFILE);
    const b = normalizeProfile({ ...PROFILE, nameRoman: 'Hanako' });
    expect(profileKey(a)).toBe(profileKey(b));
    expect(await profileHash(a)).toBe(await profileHash(b));
    expect(await profileHash(a)).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe('トークン', () => {
  it('署名したトークンは検証でき、改ざんや別の鍵では通らない', async () => {
    const t = await signToken({ ph: 'abc', cid: 'X1' }, 's1');
    expect((await verifyToken(t, 's1')).ph).toBe('abc');
    expect(await verifyToken(t, 's2')).toBeNull();
    const [body, sig] = t.split('.');
    expect(await verifyToken(`${body}x.${sig}`, 's1')).toBeNull();
    expect(await verifyToken('garbage', 's1')).toBeNull();
  });
});

describe('checkCapture', () => {
  const ok = { id: 'CAP1', status: 'COMPLETED', amount: { currency_code: 'JPY', value: '1480' }, custom_id: 'PH' };
  const opts = { priceJpy: '1480', profileHash: 'PH' };
  it('金額・通貨・状態・名前と生年月日が合えば通す', () => {
    expect(checkCapture(ok, opts)).toEqual({ ok: true, captureId: 'CAP1' });
  });
  it('どれか1つでも違えば通さない', () => {
    expect(checkCapture({ ...ok, status: 'PENDING' }, opts).reason).toBe('not_completed');
    expect(checkCapture({ ...ok, amount: { currency_code: 'USD', value: '1480' } }, opts).reason).toBe('currency');
    expect(checkCapture({ ...ok, amount: { currency_code: 'JPY', value: '1' } }, opts).reason).toBe('amount');
    expect(checkCapture({ ...ok, custom_id: 'OTHER' }, opts).reason).toBe('profile');
    expect(checkCapture(null, opts).ok).toBe(false);
  });
  it('capture 側に custom_id が無い応答は注文側の値で補う', () => {
    const r = { purchase_units: [{ custom_id: 'PH', payments: { captures: [{ ...ok, custom_id: undefined }] } }] };
    expect(firstCapture(r).custom_id).toBe('PH');
  });
});

describe('有料章の分割', () => {
  it('サイトの1章目と有料章の数がカードごとに合う', () => {
    const free = getContent().DEEP_CHAPTERS;
    for (const [card, n] of Object.entries(PAID_CHAPTER_COUNTS)) {
      expect(free[card]).toHaveLength(1);
      expect(PAID_JA[card]).toHaveLength(n);
      expect(PAID_EN[card]).toHaveLength(n);
    }
  });

  it('全カードの有料章が実際の ctx で空でない文になる(ja/en)', () => {
    const ctx = buildContext(PROFILE.name, PROFILE.nameRoman, PROFILE.y, PROFILE.m, PROFILE.d);
    for (const paid of [PAID_JA, PAID_EN]) {
      const out = renderPaidChapters(paid, ctx);
      for (const chapters of Object.values(out)) {
        for (const ch of chapters) {
          expect(typeof ch.title).toBe('string');
          expect(ch.body.length).toBeGreaterThan(20);
          expect(ch.body).not.toContain('undefined');
        }
      }
    }
  });
});

describe('worker(PayPal はモック)', () => {
  let ph;
  const call = (path, body) => worker.fetch(new Request(`https://api.test${path}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  }), ENV);

  beforeEach(async () => {
    ph = await profileHash(normalizeProfile(PROFILE));
    vi.stubGlobal('fetch', vi.fn(async (url, init) => {
      const u = String(url);
      if (u.endsWith('/v1/oauth2/token')) return Response.json({ access_token: 'AT' });
      if (u.endsWith('/v2/checkout/orders') && init.method === 'POST') {
        const body = JSON.parse(init.body);
        expect(body.purchase_units[0].amount).toEqual({ currency_code: 'JPY', value: '1480' });
        expect(body.purchase_units[0].custom_id).toBe(ph);
        return Response.json({ id: 'ORDER123' });
      }
      if (u.includes('/v2/checkout/orders/ORDER123/capture')) {
        return Response.json({ status: 'COMPLETED', purchase_units: [{ payments: { captures: [
          { id: 'CAP123', status: 'COMPLETED', amount: { currency_code: 'JPY', value: '1480' }, custom_id: ph }
        ] } }] });
      }
      if (u.includes('/v2/payments/captures/CAP123')) {
        return Response.json({ id: 'CAP123', status: 'COMPLETED', amount: { currency_code: 'JPY', value: '1480' }, custom_id: ph });
      }
      return new Response('{}', { status: 404 });
    }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('注文 → 支払い確定 → 有料章の取得まで通る', async () => {
    const order = await (await call('/order', { profile: PROFILE })).json();
    expect(order.id).toBe('ORDER123');
    const cap = await call('/capture', { orderID: 'ORDER123', profile: PROFILE });
    expect(cap.status).toBe(200);
    const { token, captureId } = await cap.json();
    expect(captureId).toBe('CAP123');
    const res = await call('/chapters', { token, profile: PROFILE, locale: 'ja' });
    expect(res.status).toBe(200);
    const { chapters } = await res.json();
    expect(chapters.lifepath).toHaveLength(PAID_CHAPTER_COUNTS.lifepath);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://example.test');
  });

  it('別の名前・生年月日ではトークンが使えない', async () => {
    const { token } = await (await call('/capture', { orderID: 'ORDER123', profile: PROFILE })).json();
    const res = await call('/chapters', { token, profile: { ...PROFILE, d: 16 }, locale: 'ja' });
    expect(res.status).toBe(403);
  });

  it('別の名前・生年月日の支払いは確定しても解放しない', async () => {
    const res = await call('/capture', { orderID: 'ORDER123', profile: { ...PROFILE, name: '別人' } });
    expect(res.status).toBe(402);
  });

  it('取引ID から購入済みを開き直せる', async () => {
    const res = await call('/restore', { captureId: 'CAP123', profile: PROFILE });
    expect(res.status).toBe(200);
    expect((await res.json()).token).toBeTruthy();
  });

  it('トークンなし・不正な入力は弾く', async () => {
    expect((await call('/chapters', { token: 'x.y', profile: PROFILE })).status).toBe(403);
    expect((await call('/order', { profile: { name: '' } })).status).toBe(400);
    expect((await call('/capture', { orderID: '../evil', profile: PROFILE })).status).toBe(400);
  });
});
