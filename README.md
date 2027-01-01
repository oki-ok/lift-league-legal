# プライバシーポリシーとアカウント削除ページの公開方法

App Store Connect と Google Play には **HTTPS の公開URL** が必要です。

## 公開URL

- プライバシーポリシー: `https://oki-ok.github.io/lift-league-legal/privacy.html`
- 利用規約: `https://oki-ok.github.io/lift-league-legal/terms.html`
- アカウント削除の依頼: `https://oki-ok.github.io/lift-league-legal/delete-account.html`
- Webランク判定: `https://oki-ok.github.io/lift-league-legal/rank/`
- BIG3記録会の公開順位: `https://oki-ok.github.io/lift-league-legal/meet/#公開トークン`
- BIG3記録会の事前申込: `https://oki-ok.github.io/lift-league-legal/meet/entry/#申込トークン`

Google Play のデータセーフティでは、アカウント削除用URLに削除依頼ページを登録します。

## GitHub Pages

1. GitHub の公開リポジトリ `oki-ok/lift-league-legal` に、このフォルダの HTML を置く
2. Settings → Pages → Branch `main` / folder `/` を有効化
3. 上の URL が開けることを確認する
4. `env.json` に追加:

```json
"PRIVACY_POLICY_URL": "https://oki-ok.github.io/lift-league-legal/privacy.html",
"SUPPORT_EMAIL": "あなたのメール@example.com"
```

5. App Store Connect の「プライバシーポリシーURL」にも同じURLを入力

## メールアドレス

ページ内の連絡先は、実際に受信できるメールにしてください。
