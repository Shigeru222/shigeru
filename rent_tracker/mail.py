import base64
from datetime import datetime, timedelta, timezone
import requests

GRAPH_BASE = "https://graph.microsoft.com/v1.0"


def find_report_email(token: str, sender: str, subject_keyword: str, days: int) -> dict | None:
    """指定差出人・件名キーワードの直近メールを返す。見つからなければ None。"""
    since = (datetime.now(timezone.utc) - timedelta(days=days)).strftime(
        "%Y-%m-%dT00:00:00Z"
    )
    filter_q = (
        f"from/emailAddress/address eq '{sender}'"
        f" and receivedDateTime ge {since}"
        f" and contains(subject, '{subject_keyword}')"
    )
    headers = {"Authorization": f"Bearer {token}"}
    resp = requests.get(
        f"{GRAPH_BASE}/me/messages",
        headers=headers,
        params={
            "$filter": filter_q,
            "$select": "id,subject,receivedDateTime,hasAttachments",
            "$orderby": "receivedDateTime desc",
            "$top": 5,
        },
        timeout=30,
    )
    resp.raise_for_status()
    messages = resp.json().get("value", [])
    return messages[0] if messages else None


def download_pdf_attachment(token: str, message_id: str) -> tuple[bytes | None, str | None]:
    """メッセージから最初の PDF 添付ファイルを取得する。"""
    headers = {"Authorization": f"Bearer {token}"}
    resp = requests.get(
        f"{GRAPH_BASE}/me/messages/{message_id}/attachments",
        headers=headers,
        timeout=60,
    )
    resp.raise_for_status()

    for attachment in resp.json().get("value", []):
        content_type = attachment.get("contentType", "")
        if "pdf" in content_type.lower() or attachment.get("name", "").lower().endswith(".pdf"):
            content = base64.b64decode(attachment["contentBytes"])
            return content, attachment["name"]

    return None, None
