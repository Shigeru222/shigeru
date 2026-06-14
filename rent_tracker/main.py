"""
家賃推移管理スクリプト
毎月16日に Windows タスクスケジューラーから実行する想定。

実行方法:
    python main.py
"""

import logging
import sys
from datetime import datetime

from auth import get_access_token
from config import (
    EXCEL_FILENAME,
    ONEDRIVE_SHARE_URL,
    SEARCH_DAYS,
    SENDER_EMAIL,
    SUBJECT_KEYWORD,
)
from mail import download_pdf_attachment, find_report_email
from onedrive import download_file, resolve_folder, upload_file
from pdf_parser import parse as parse_pdf
from excel_writer import update as update_excel

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.StreamHandler(sys.stdout),
        logging.FileHandler("rent_tracker.log", encoding="utf-8"),
    ],
)
log = logging.getLogger(__name__)


def main() -> None:
    log.info("=== 家賃推移管理スクリプト 開始 ===")

    # 1. 認証
    log.info("Microsoft Graph API に認証中...")
    token = get_access_token()
    log.info("認証完了")

    # 2. OneDrive フォルダを解決
    log.info("OneDrive フォルダを解決中...")
    drive_id, folder_item_id = resolve_folder(token, ONEDRIVE_SHARE_URL)
    log.info(f"フォルダ解決完了 drive_id={drive_id}")

    # 3. 対象メールを検索
    log.info(f"過去 {SEARCH_DAYS} 日以内のメールを検索中... (from={SENDER_EMAIL})")
    message = find_report_email(token, SENDER_EMAIL, SUBJECT_KEYWORD, SEARCH_DAYS)
    if not message:
        log.warning("対象メールが見つかりませんでした。処理を終了します。")
        return

    log.info(f"メール発見: subject='{message['subject']}' received={message['receivedDateTime']}")

    # 4. PDF 添付ファイルを取得
    log.info("PDF 添付ファイルをダウンロード中...")
    pdf_bytes, original_name = download_pdf_attachment(token, message["id"])
    if pdf_bytes is None:
        log.error("PDF 添付ファイルが見つかりませんでした。")
        return
    log.info(f"PDF 取得完了: {original_name} ({len(pdf_bytes):,} bytes)")

    # 5. PDF を解析して年月・家賃・共益費を抽出
    log.info("PDF を解析中...")
    report = parse_pdf(pdf_bytes)
    log.info(f"解析完了: 対象期間={report.year_month}")
    for room in report.rents:
        log.info(
            f"  {room}号室: 家賃={report.rents[room]:,}円 / 共益費={report.common_fees[room]:,}円"
        )

    # 6. PDF を OneDrive に保存
    pdf_filename = f"管理報告書_{report.year_month.replace('/', '')}_{original_name}"
    log.info(f"PDF を OneDrive に保存中... ({pdf_filename})")
    upload_file(token, drive_id, folder_item_id, pdf_filename, pdf_bytes)
    log.info("PDF 保存完了")

    # 7. Excel をダウンロード → 更新 → アップロード
    log.info(f"Excel ファイルを取得中... ({EXCEL_FILENAME})")
    excel_bytes = download_file(token, drive_id, folder_item_id, EXCEL_FILENAME)
    if excel_bytes is None:
        log.info("Excel ファイルが存在しないため、新規作成します。")

    log.info(f"{report.year_month} のデータを Excel に書き込み中...")
    updated_excel = update_excel(excel_bytes, report)

    log.info("更新した Excel を OneDrive にアップロード中...")
    upload_file(token, drive_id, folder_item_id, EXCEL_FILENAME, updated_excel)
    log.info("Excel 更新完了")

    log.info("=== 処理完了 ===")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        log.exception(f"予期しないエラーが発生しました: {e}")
        sys.exit(1)
