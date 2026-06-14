# 家賃推移管理スクリプト セットアップ手順

## 前提
- Python 3.11 以上
- Windows PC（タスクスケジューラーを使用）

---

## Step 1: Azure アプリ登録（初回のみ）

1. https://portal.azure.com にサインイン（Outlook.com と同じ Microsoft アカウント）
2. 「Microsoft Entra ID」→「アプリの登録」→「新規登録」
3. 以下を設定して「登録」
   - 名前: `RentTracker`（任意）
   - サポートされるアカウントの種類: **個人用 Microsoft アカウントのみ**
   - リダイレクト URI: 設定不要（デバイスコードフローを使うため）
4. 登録後の画面に表示される「**アプリケーション（クライアント）ID**」をコピー
5. 「API のアクセス許可」→「アクセス許可の追加」→「Microsoft Graph」→「委任されたアクセス許可」
   - `Mail.Read`
   - `Files.ReadWrite`
   - `offline_access`
6. 「管理者の同意を与える」ボタンをクリック

---

## Step 2: スクリプトの設定

1. `config.py` を開き、`CLIENT_ID` に Step 1 で取得したクライアント ID を貼り付ける

```python
CLIENT_ID = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

---

## Step 3: Python 環境のセットアップ

```bat
cd rent_tracker
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

---

## Step 4: 初回認証

```bat
python main.py
```

初回はブラウザ認証が求められます。

```
To sign in, use a web browser to open the page https://microsoft.com/devicelogin
and enter the code XXXXXXXX to authenticate.
```

表示された URL にアクセスし、コードを入力 → Outlook.com アカウントでサインイン。
認証後、`token_cache.bin` が生成されます（次回以降は自動ログイン）。

---

## Step 5: Windows タスクスケジューラー設定

毎月16日 09:00 に自動実行する設定です。

1. 「タスクスケジューラー」を開く
2. 「タスクの作成」
3. **全般タブ**
   - 名前: `家賃推移更新`
   - 「ユーザーがログオンしているかどうかにかかわらず実行する」を選択
4. **トリガータブ** → 「新規」
   - タスクの開始: スケジュールに従う
   - 毎月: 16 日、09:00
5. **操作タブ** → 「新規」
   - プログラム: `C:\path\to\rent_tracker\.venv\Scripts\python.exe`
   - 引数: `main.py`
   - 開始（作業フォルダ）: `C:\path\to\rent_tracker`
6. 「OK」で保存

---

## ログ確認

実行ログは `rent_tracker.log` に出力されます。

```
2026-06-16 09:00:01 [INFO] === 家賃推移管理スクリプト 開始 ===
2026-06-16 09:00:03 [INFO] メール発見: subject='【GRADUS東門前】賃料送金について'
2026-06-16 09:00:05 [INFO] 解析完了: 対象期間=2026/06
2026-06-16 09:00:05 [INFO]   101号室: 家賃=62,000円 / 共益費=4,500円
...
2026-06-16 09:00:10 [INFO] === 処理完了 ===
```

---

## Excel の出力フォーマット（OneDrive に保存）

| 年月 | 101_家賃 | 101_共益費 | 102_家賃 | ... | 303_共益費 |
|------|---------|-----------|---------|-----|-----------|
| 2026/06 | 62000 | 4500 | 59000 | ... | 4500 |
| 2026/07 | ... | | | | |
