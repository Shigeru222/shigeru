import base64
import requests

GRAPH_BASE = "https://graph.microsoft.com/v1.0"


def _share_id(url: str) -> str:
    """OneDrive 共有 URL を Graph API 用の shares/{id} 形式に変換する。"""
    encoded = base64.urlsafe_b64encode(url.encode()).rstrip(b"=").decode()
    return f"u!{encoded}"


def resolve_folder(token: str, share_url: str) -> tuple[str, str]:
    """共有リンクを解決して (driveId, itemId) を返す。"""
    headers = {"Authorization": f"Bearer {token}"}
    resp = requests.get(
        f"{GRAPH_BASE}/shares/{_share_id(share_url)}/driveItem",
        headers=headers,
        timeout=30,
    )
    resp.raise_for_status()
    item = resp.json()
    drive_id = item["parentReference"]["driveId"]
    item_id = item["id"]
    return drive_id, item_id


def upload_file(token: str, drive_id: str, folder_item_id: str, filename: str, data: bytes) -> dict:
    """OneDrive フォルダにファイルをアップロード（上書き）する。"""
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/octet-stream",
    }
    resp = requests.put(
        f"{GRAPH_BASE}/drives/{drive_id}/items/{folder_item_id}:/{filename}:/content",
        headers=headers,
        data=data,
        timeout=120,
    )
    resp.raise_for_status()
    return resp.json()


def download_file(token: str, drive_id: str, folder_item_id: str, filename: str) -> bytes | None:
    """OneDrive からファイルをダウンロードする。存在しない場合は None。"""
    headers = {"Authorization": f"Bearer {token}"}
    resp = requests.get(
        f"{GRAPH_BASE}/drives/{drive_id}/items/{folder_item_id}:/{filename}:/content",
        headers=headers,
        timeout=60,
    )
    if resp.status_code == 404:
        return None
    resp.raise_for_status()
    return resp.content
