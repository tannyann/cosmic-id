# 買い切り(宇宙の取扱説明書)の決済 — PayPal

2026-12-24 Koyo 決定: 売り方は**取扱説明書の買い切り**、決済は **PayPal**。
Stripe と Square は、日本では占い・サイキックサービスを禁止業種にしているため使わない
([Stripe 禁止業種](https://stripe.com/ja-jp/legal/restricted-businesses) / [Square](https://squareup.com/help/jp/ja/article/8470-prohibited-goods-and-services-with-square-point-of-sale))。

## 仕組み

- 各カードの拡張チャプターのうち **1章目は無料**(サイトに同梱: `src/i18n/locales/*/deep-chapters.js`)。
- **2章目以降は有料**。本文は `workers/premium/paid-chapters/` にあり、
  - 販売なしのビルド(`VITE_PREMIUM_API_URL` が空)では、今までどおり全章を無料で表示する。
  - 販売ありのビルドでは本文をサイトに含めず、支払い確認サーバー(`workers/premium/worker.mjs`, Cloudflare Workers)が
    購入済みの人にだけ返す。
- 購入は「名前 + 生年月日」に結びつく(`src/premiumProfile.js`)。PayPal には名前・生年月日そのものではなくハッシュだけを渡す。
- 支払い後、サーバーが PayPal に支払い済み・金額・通貨・購入者を確かめ、署名つきトークンを返す。
  トークンは端末に保存されるが、章を返すたびにサーバーが署名を確かめる。
- 端末を変えたときは、PayPal の取引ID と同じ名前・生年月日で「購入済みを開く」から開き直せる。

**注意:** このリポジトリは公開されているので、`workers/premium/paid-chapters/` の本文は GitHub 上では誰でも読める
(git の履歴にも残っている)。本文を本当に守るには、有料の本文を書き直してリポジトリの外(非公開の場所)に置くか、
リポジトリを非公開にする(その場合サイトの公開先を GitHub Pages から Cloudflare Pages などに移す)。

## 売り始めるまでの手順

Koyo がやること(アカウント・規約・お金に関わるもの):

1. PayPal のビジネスアカウントを作り、本人確認を済ませる。占い系のデジタルコンテンツの販売でよいか PayPal に確かめる。
2. [PayPal Developer](https://developer.paypal.com/) でアプリを作り、**Sandbox** の Client ID と Secret を発行する。
3. Cloudflare のアカウントを作る。
4. 価格を決め、`public/legal.html` の特定商取引法の【】(販売事業者・運営責任者・所在地・連絡先・価格)を埋める。

サーバーを置く(テスト環境):

```bash
cd workers/premium
npx wrangler login
npx wrangler secret put PAYPAL_CLIENT_ID      # Sandbox の Client ID
npx wrangler secret put PAYPAL_CLIENT_SECRET  # Sandbox の Secret
npx wrangler secret put TOKEN_SECRET          # 長いランダム文字列(例: openssl rand -hex 32)
npx wrangler deploy
```

`wrangler.toml` の `PRICE_JPY`(価格)、`PAYPAL_ENV`(`sandbox` / `live`)、`ALLOWED_ORIGIN`(サイトの URL)を確認する。

サイトのビルドに渡す値(GitHub の Settings → Secrets and variables → Actions → Variables):

- `VITE_PREMIUM_API_URL` … デプロイした Worker の URL
- `VITE_PAYPAL_CLIENT_ID` … PayPal の Client ID(公開してよい値)
- `VITE_PREMIUM_PRICE_JPY` … 表示用の価格(`PRICE_JPY` と同じ値)

この3つを入れて main をビルドし直すと、販売ありのサイトになる。Sandbox の購入者アカウントで買えるか確かめてから、
PayPal を Live の Client ID / Secret に替え、`PAYPAL_ENV = "live"` にして売り始める。

## テスト

`npm test` の `src/__tests__/premium.test.js` が、トークンの署名・支払い確認・注文から章の取得まで(PayPal はモック)を確かめる。
