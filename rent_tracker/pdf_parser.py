import io
import re
from dataclasses import dataclass

import pdfplumber

ROOMS = ["101", "102", "103", "201", "202", "203", "301", "302", "303"]


@dataclass
class ReportData:
    year_month: str          # 例: "2026/06"
    rents: dict[str, int]    # {"101": 62000, ...}
    common_fees: dict[str, int]


def parse(pdf_bytes: bytes) -> ReportData:
    with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
        page = pdf.pages[0]
        year_month = _extract_year_month(page.extract_text() or "")
        rents, common_fees = _extract_values(page)

    return ReportData(year_month=year_month, rents=rents, common_fees=common_fees)


def _extract_year_month(text: str) -> str:
    match = re.search(r"対象期間\s+(\d{4})年(\d{1,2})月", text)
    if match:
        return f"{match.group(1)}/{int(match.group(2)):02d}"
    raise ValueError("対象期間が PDF から取得できませんでした")


def _extract_values(page) -> tuple[dict[str, int], dict[str, int]]:
    """テーブル抽出を試み、失敗したらテキストから正規表現で取得する。"""
    tables = page.extract_tables() or []
    for table in tables:
        result = _parse_table(table)
        if result:
            return result

    # フォールバック: テキストから 9 個並ぶ金額列を抽出
    return _parse_text(page.extract_text() or "")


def _parse_table(table: list[list]) -> tuple[dict, dict] | None:
    """
    テーブルの各行を走査し、「家賃」「共益費」行の値を抽出する。
    行の先頭セルがラベル、残りのセルが各部屋の値である前提。
    """
    rent_row = None
    fee_row = None

    for row in table:
        if not row:
            continue
        label = (row[0] or "").strip()
        if label == "家賃" and rent_row is None:
            rent_row = row[1:]
        elif label == "共益費" and fee_row is None:
            fee_row = row[1:]

        if rent_row is not None and fee_row is not None:
            break

    if rent_row is None or fee_row is None:
        return None

    rents = _cells_to_dict(rent_row)
    fees = _cells_to_dict(fee_row)
    if len(rents) != 9 or len(fees) != 9:
        return None
    return rents, fees


def _cells_to_dict(cells: list) -> dict[str, int]:
    values = []
    for cell in cells:
        if cell is None:
            continue
        amount = _parse_yen(str(cell))
        if amount is not None:
            values.append(amount)
        if len(values) == 9:
            break
    if len(values) != 9:
        return {}
    return dict(zip(ROOMS, values))


def _parse_text(text: str) -> tuple[dict[str, int], dict[str, int]]:
    """
    テキストから 9 個連続する ¥XX,XXX パターンを探し、
    最初の組を家賃、2番目の組を共益費とする。
    """
    pattern = r"((?:¥[\d,]+\s+){8}¥[\d,]+)"
    matches = re.findall(pattern, text)
    if len(matches) < 2:
        raise ValueError(
            f"家賃・共益費のパターンが PDF テキストから取得できませんでした。\n"
            f"見つかったパターン数: {len(matches)}"
        )

    rents = _line_to_dict(matches[0])
    fees = _line_to_dict(matches[1])
    return rents, fees


def _line_to_dict(line: str) -> dict[str, int]:
    amounts = [_parse_yen(t) for t in line.split() if _parse_yen(t) is not None]
    return dict(zip(ROOMS, amounts[:9]))


def _parse_yen(s: str) -> int | None:
    s = s.strip().lstrip("¥").replace(",", "")
    try:
        return int(s)
    except ValueError:
        return None
