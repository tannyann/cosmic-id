/**
 * Premium(買い切り)の購入を「名前 + 生年月日」に結びつけるためのキー。
 * 画面と支払い確認サーバー(workers/premium/)で同じ値を出すために共有する。
 * 秘密の値は含まない(ここはサイトにも同梱される)。
 */

/**
 * 入力を検証して正規化する。不正なら null。
 * @param {{ name?: unknown, nameRoman?: unknown, y?: unknown, m?: unknown, d?: unknown }} p
 */
export function normalizeProfile(p) {
  if (!p || typeof p !== 'object') return null;
  const name = typeof p.name === 'string' ? p.name.normalize('NFC').trim() : '';
  const nameRoman = typeof p.nameRoman === 'string' ? p.nameRoman.normalize('NFC').trim() : '';
  const y = Number(p.y);
  const m = Number(p.m);
  const d = Number(p.d);
  if (!name || name.length > 100 || nameRoman.length > 100) return null;
  if (!Number.isInteger(y) || y < 1900 || y > 2100) return null;
  if (!Number.isInteger(m) || m < 1 || m > 12) return null;
  if (!Number.isInteger(d) || d < 1 || d > 31) return null;
  return { name, nameRoman, y, m, d };
}

/** ローマ字名は表示の補助なので、購入の結びつけには使わない。 */
export function profileKey(p) {
  return `${p.y}-${p.m}-${p.d}|${p.name}`;
}

/** @returns {Promise<string>} SHA-256(hex) */
export async function profileHash(p) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(profileKey(p)));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
