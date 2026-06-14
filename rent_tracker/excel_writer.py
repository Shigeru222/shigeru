import io
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

from config import ROOMS
from pdf_parser import ReportData

HEADER_FILL = PatternFill("solid", fgColor="1F4E79")
HEADER_FONT = Font(color="FFFFFF", bold=True)
SUB_FILL = PatternFill("solid", fgColor="BDD7EE")


def _build_headers() -> list[str]:
    headers = ["年月"]
    for room in ROOMS:
        headers.append(f"{room}_家賃")
        headers.append(f"{room}_共益費")
    return headers


def update(excel_bytes: bytes | None, data: ReportData) -> bytes:
    """
    既存 Excel（bytes）に月次行を追記して返す。
    excel_bytes が None なら新規作成する。
    """
    if excel_bytes:
        wb = load_workbook(io.BytesIO(excel_bytes))
        ws = wb.active
    else:
        wb = Workbook()
        ws = wb.active
        ws.title = "家賃推移"
        _write_header(ws)

    # 重複チェック: 同じ年月がすでに存在すれば上書き
    target_row = None
    for row in ws.iter_rows(min_row=2, max_col=1, values_only=False):
        cell = row[0]
        if str(cell.value) == data.year_month:
            target_row = cell.row
            break

    if target_row is None:
        target_row = ws.max_row + 1

    _write_data_row(ws, target_row, data)
    _auto_column_width(ws)

    buf = io.BytesIO()
    wb.save(buf)
    return buf.getvalue()


def _write_header(ws) -> None:
    headers = _build_headers()
    for col, header in enumerate(headers, start=1):
        cell = ws.cell(row=1, column=col, value=header)
        if col == 1:
            cell.fill = HEADER_FILL
            cell.font = HEADER_FONT
        else:
            cell.fill = SUB_FILL
            cell.font = Font(bold=True)
        cell.alignment = Alignment(horizontal="center")


def _write_data_row(ws, row: int, data: ReportData) -> None:
    ws.cell(row=row, column=1, value=data.year_month)
    col = 2
    for room in ROOMS:
        ws.cell(row=row, column=col, value=data.rents.get(room, 0))
        col += 1
        ws.cell(row=row, column=col, value=data.common_fees.get(room, 0))
        col += 1


def _auto_column_width(ws) -> None:
    for col in ws.columns:
        max_len = max((len(str(cell.value or "")) for cell in col), default=0)
        ws.column_dimensions[get_column_letter(col[0].column)].width = max_len + 4
