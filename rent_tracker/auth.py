import msal
import os
from config import CLIENT_ID, TOKEN_CACHE_FILE

SCOPES = ["Mail.Read", "Files.ReadWrite", "offline_access"]
# personal Microsoft account (outlook.com) 用テナント
AUTHORITY = "https://login.microsoftonline.com/consumers"


def get_access_token() -> str:
    cache = msal.SerializableTokenCache()
    if os.path.exists(TOKEN_CACHE_FILE):
        with open(TOKEN_CACHE_FILE, "r") as f:
            cache.deserialize(f.read())

    app = msal.PublicClientApplication(
        CLIENT_ID,
        authority=AUTHORITY,
        token_cache=cache,
    )

    accounts = app.get_accounts()
    result = None
    if accounts:
        result = app.acquire_token_silent(SCOPES, account=accounts[0])

    if not result:
        # 初回 or キャッシュ切れ: デバイスコードフローで認証
        flow = app.initiate_device_flow(scopes=SCOPES)
        if "user_code" not in flow:
            raise RuntimeError(f"デバイスコードフロー開始失敗: {flow}")
        print("\n" + flow["message"] + "\n")
        result = app.acquire_token_by_device_flow(flow)

    if "access_token" not in result:
        raise RuntimeError(
            f"認証失敗: {result.get('error')} - {result.get('error_description')}"
        )

    if cache.has_state_changed:
        with open(TOKEN_CACHE_FILE, "w") as f:
            f.write(cache.serialize())

    return result["access_token"]
