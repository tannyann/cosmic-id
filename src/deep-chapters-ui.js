/**
 * 拡張リーディング — カードモーダルに深層チャプターを差し込む。
 *
 * 1 章目はサイトに同梱(無料)。2 章目以降は:
 *  - 販売なしのビルド(VITE_PREMIUM_API_URL が空): 同梱の本文をそのまま無料で表示
 *  - 販売ありのビルド: 本文はサイトに含めず、購入済みなら支払い確認サーバーから取得。
 *    未購入ならロック表示と購入パネル(premium.js)
 */
import { getContent, getUI, getLocale } from './i18n/index.js';
import { escapeHtml } from './util.js';
import {
  isPremiumGateActive,
  renderPremiumCtaPanel,
  bindPremiumCta
} from './premium.js';
import { fetchPaidChapters } from './premium-api.js';
import { PAID_CHAPTER_COUNTS } from './data/paidChapterCounts.js';

/*
 * 販売なしのビルドだけ有料章の本文を読み込む。販売ありのビルドでは
 * 条件がビルド時に false になり、この import ごとバンドルから消える(本文を配らない)。
 */
const localPaidPromise = !import.meta.env?.VITE_PREMIUM_API_URL
  ? Promise.all([
    import('../workers/premium/paid-chapters/ja.js'),
    import('../workers/premium/paid-chapters/en.js')
  ]).then(([ja, en]) => ({ ja: ja.PAID_CHAPTERS, en: en.PAID_CHAPTERS }))
  : null;

const PAID_TOTAL = Object.values(PAID_CHAPTER_COUNTS).reduce((a, b) => a + b, 0);

function getFreeChapters(cardKey) {
  const content = getContent();
  return content.DEEP_CHAPTERS?.[cardKey] ?? [];
}

const evalPart = (v, ctx) => (typeof v === 'function' ? v(ctx) : v);

function renderChapter({ title, body }, i, locked) {
  const u = getUI().premiumGate ?? {};
  const lockLabel = u.chapterLocked ?? 'Premium';
  return `
    <article class="dc-chapter${locked ? ' dc-locked' : ''}" style="animation-delay:${0.05 + i * 0.06}s"
      ${locked ? `aria-label="${escapeHtml(title)} — ${escapeHtml(lockLabel)}"` : ''}>
      <h4 class="dc-chapter-title">
        ${locked ? `<span class="dc-lock-badge" aria-hidden="true">🔒</span>` : ''}
        ${escapeHtml(title)}
      </h4>
      ${body ? `<p class="dc-chapter-body">${escapeHtml(body)}</p>` : ''}
      ${locked ? `<p class="dc-lock-hint">${escapeHtml(u.tapToUnlock ?? '')}</p>` : ''}
    </article>
  `;
}

function bindReadMore(container) {
  const u = getUI().deepChapters ?? {};
  const items = container.querySelectorAll('.dc-chapter:not(.dc-locked)');
  if (items.length <= 2) return;

  items.forEach((c, i) => {
    if (i >= 2) c.classList.add('dc-hidden');
  });

  const moreBtn = document.createElement('button');
  moreBtn.className = 'dc-more';
  moreBtn.type = 'button';
  moreBtn.textContent = u.readMore ?? `もっと読む (${items.length - 2})`;
  container.appendChild(moreBtn);

  moreBtn.addEventListener('click', () => {
    items.forEach(c => c.classList.remove('dc-hidden'));
    moreBtn.remove();
  });
}

/** 2 章目以降を { title, body } の配列で返す。読めない(未購入)なら null。 */
async function resolvePaid(cardKey, ctx) {
  if (localPaidPromise) {
    const all = await localPaidPromise;
    const list = all[getLocale() === 'en' ? 'en' : 'ja']?.[cardKey] ?? [];
    return list.map(ch => ({ title: evalPart(ch.title, ctx), body: evalPart(ch.body, ctx) }));
  }
  const profile = { name: ctx.name, nameRoman: ctx.nameRoman, y: ctx.y, m: ctx.m, d: ctx.d };
  const chapters = await fetchPaidChapters(profile, getLocale());
  return chapters ? (chapters[cardKey] ?? []) : null;
}

function fillSection(section, cardKey, ctx, paid, loadFailed) {
  const u = getUI().premiumGate ?? {};
  const free = getFreeChapters(cardKey)
    .map(ch => ({ title: evalPart(ch.title, ctx), body: evalPart(ch.body, ctx) }));
  const lockedCount = paid ? 0 : (PAID_CHAPTER_COUNTS[cardKey] ?? 0);
  const locked = Array.from({ length: lockedCount }, (_, i) => ({
    title: String(u.lockedTitle ?? '').replace('{n}', String(free.length + i + 1)),
    body: ''
  }));
  const shown = [...free, ...(paid ?? [])];

  const list = section.querySelector('.dc-list');
  list.innerHTML = [
    ...shown.map((ch, i) => renderChapter(ch, i, false)),
    ...locked.map((ch, i) => renderChapter(ch, shown.length + i, true))
  ].join('');

  section.querySelector('#premium-cta-panel')?.remove();
  section.querySelector('.dc-load-note')?.remove();
  if (loadFailed) {
    list.insertAdjacentHTML('afterend', `<p class="premium-cta-note dc-load-note">${escapeHtml(u.loadFailed ?? '')}</p>`);
  }
  if (lockedCount > 0) {
    list.insertAdjacentHTML('afterend', renderPremiumCtaPanel(PAID_TOTAL));
    const profile = { name: ctx.name, nameRoman: ctx.nameRoman, y: ctx.y, m: ctx.m, d: ctx.d };
    bindPremiumCta(section, profile, () => refresh(section, cardKey, ctx));
  } else {
    bindReadMore(list);
  }
}

async function refresh(section, cardKey, ctx) {
  let paid = null;
  let failed = false;
  try {
    paid = await resolvePaid(cardKey, ctx);
  } catch {
    failed = true;
  }
  if (!section.isConnected) return;
  fillSection(section, cardKey, ctx, paid, failed);
}

export function mountDeepChapters(cardKey, ctx) {
  const free = getFreeChapters(cardKey);
  if (!free.length) return;

  const whatPanel = document.querySelector('.depth-panel[data-depth-panel="what"]');
  const target = whatPanel ?? document.getElementById('modal-body');
  if (!target) return;
  if (target.querySelector('.dc-section')) return;

  const u = getUI().deepChapters ?? {};
  const section = document.createElement('section');
  section.className = 'dc-section';
  section.innerHTML = `
    <header class="dc-header">
      <p class="dc-eyebrow">${escapeHtml(u.eyebrow ?? 'EXTENDED READING')}</p>
      <h3 class="dc-title">${escapeHtml(u.title ?? 'より深く読み解く')}</h3>
      <p class="dc-lead">${escapeHtml(u.lead ?? '')}</p>
    </header>
    <div class="dc-list"></div>
  `;
  target.appendChild(section);

  // 1 章目はすぐ出し、2 章目以降は読み込めたら差し替える
  fillSection(section, cardKey, ctx, isPremiumGateActive() ? null : [], false);
  refresh(section, cardKey, ctx);
}
