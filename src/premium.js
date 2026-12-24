/**
 * Premium(宇宙の取扱説明書・買い切り)の購入パネル。
 * 支払いは PayPal、確認は支払い確認サーバー(workers/premium/)。手順は docs/PAYMENTS.md。
 * VITE_PREMIUM_API_URL が空のビルドでは販売せず、全章を無料で表示する。
 */
import { showToast, escapeHtml } from './util.js';
import { getUI } from './i18n/index.js';
import {
  PREMIUM_API_URL, PAYPAL_CLIENT_ID, PREMIUM_PRICE_JPY,
  createOrder, captureOrder, restorePurchase, loadPayPalSdk
} from './premium-api.js';

export const PREMIUM_CONFIG = {
  /** サーバーと PayPal の設定がそろったビルドだけ販売する */
  enabled: Boolean(PREMIUM_API_URL && PAYPAL_CLIENT_ID),
  freeChapterCount: 1
};

export function isPremiumGateActive() {
  return PREMIUM_CONFIG.enabled;
}

const fill = (s, vars) => String(s ?? '').replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

/** 購入パネルの HTML(価格・内容・返品不可・特商法を購入ボタンのすぐ上に出す) */
export function renderPremiumCtaPanel(paidTotal) {
  const u = getUI().premiumGate ?? {};
  const points = Array.isArray(u.points) ? u.points : [];
  return `
    <aside class="premium-cta-panel" id="premium-cta-panel" hidden>
      <p class="premium-cta-eyebrow">${escapeHtml(u.eyebrow ?? 'Premium')}</p>
      <h4 class="premium-cta-title">${escapeHtml(u.title ?? '')}</h4>
      <p class="premium-cta-lead">${escapeHtml(fill(u.lead, { n: paidTotal }))}</p>
      ${PREMIUM_PRICE_JPY ? `<p class="premium-cta-price">${escapeHtml(fill(u.priceLine, { price: Number(PREMIUM_PRICE_JPY).toLocaleString('ja-JP') }))}</p>` : ''}
      <ul class="premium-cta-points">
        ${points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
      </ul>
      <p class="premium-cta-note"><a href="./legal.html#tokushoho">${escapeHtml(u.legalLink ?? '')}</a></p>
      <p class="premium-cta-note" data-paypal-status>${escapeHtml(u.payHint ?? '')}</p>
      <div class="premium-paypal-buttons" data-paypal-buttons></div>
      <details class="premium-unlock-details">
        <summary>${escapeHtml(u.alreadyPurchased ?? '')}</summary>
        <form class="premium-unlock-form" data-premium-restore-form>
          <label class="sr-only" for="premium-restore-id">${escapeHtml(u.restoreLabel ?? '')}</label>
          <input type="text" id="premium-restore-id" class="premium-unlock-input"
            placeholder="${escapeHtml(u.restorePlaceholder ?? '')}" autocomplete="off" spellcheck="false">
          <button type="submit" class="share-btn">${escapeHtml(u.restoreCta ?? '')}</button>
        </form>
        <p class="premium-cta-note">${escapeHtml(u.restoreNote ?? '')}</p>
      </details>
    </aside>
  `;
}

async function mountPayPalButtons(panel, profile, onUnlocked) {
  const box = panel.querySelector('[data-paypal-buttons]');
  const status = panel.querySelector('[data-paypal-status]');
  if (!box || box.dataset.mounted) return;
  box.dataset.mounted = '1';
  const u = getUI().premiumGate ?? {};
  if (status) status.textContent = u.loadingPayPal ?? '';
  try {
    const paypal = await loadPayPalSdk();
    if (status) status.textContent = u.payHint ?? '';
    await paypal.Buttons({
      createOrder: () => createOrder(profile),
      onApprove: async data => {
        try {
          const captureId = await captureOrder(data.orderID, profile);
          showToast(fill(u.paid, { id: captureId }), 8000);
          onUnlocked();
        } catch {
          showToast(u.failed ?? '');
        }
      },
      onError: () => showToast(u.failed ?? '')
    }).render(box);
  } catch {
    delete box.dataset.mounted;
    if (status) status.textContent = u.failed ?? '';
  }
}

/**
 * CTA パネルとロック章のイベント配線。
 * @param {HTMLElement} root
 * @param {{name:string,nameRoman:string,y:number,m:number,d:number}} profile
 * @param {() => void} onUnlocked 購入・復元が済んだ時に章を描き直す
 */
export function bindPremiumCta(root, profile, onUnlocked) {
  const panel = root.querySelector('#premium-cta-panel');
  if (!panel) return;

  const showPanel = () => {
    panel.hidden = false;
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    mountPayPalButtons(panel, profile, onUnlocked);
  };

  root.querySelectorAll('.dc-chapter.dc-locked').forEach(ch => {
    ch.setAttribute('tabindex', '0');
    ch.setAttribute('role', 'button');
    ch.addEventListener('click', showPanel);
    ch.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showPanel();
      }
    });
  });

  panel.querySelector('[data-premium-restore-form]')?.addEventListener('submit', async e => {
    e.preventDefault();
    const input = panel.querySelector('#premium-restore-id');
    const id = input?.value?.trim().toUpperCase();
    if (!id) return;
    const u = getUI().premiumGate ?? {};
    try {
      await restorePurchase(id, profile);
      showToast(u.restored ?? '');
      onUnlocked();
    } catch {
      showToast(u.restoreFailed ?? '');
    }
  });
}
