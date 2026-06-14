# Microsoft Graph API アプリ設定
# Azure Portal でアプリ登録後に取得した Client ID を設定してください
CLIENT_ID = "YOUR_CLIENT_ID_HERE"

# メール検索条件
SENDER_EMAIL = "ocs_d2@renosy-am.co.jp"
SUBJECT_KEYWORD = "賃料送金"

# OneDrive: 管理報告書の保存先フォルダ（共有リンク）
ONEDRIVE_SHARE_URL = "https://1drv.ms/f/c/0da449ad6a5f6044/IgDStzfjIRwoS4MQ0fC37XqQAetBY4EqdyhMwiggCavUifg"

# OneDrive: 家賃推移 Excel のファイル名（保存先フォルダと同じ場所に置く）
EXCEL_FILENAME = "家賃推移.xlsx"

# 管理対象の部屋番号（固定）
ROOMS = ["101", "102", "103", "201", "202", "203", "301", "302", "303"]

# 認証トークンのキャッシュファイル（スクリプトと同じディレクトリに作成）
TOKEN_CACHE_FILE = "token_cache.bin"

# メール検索対象の日数（実行日から遡る日数）
SEARCH_DAYS = 14
