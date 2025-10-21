#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Script để import gói dịch vụ từ file Excel
"""
import os
import sys
import openpyxl
from decimal import Decimal

# Add path để có thể import trong local
sys.path.insert(0, os.path.dirname(__file__))

def read_packages_from_excel(excel_file):
    """Đọc danh sách gói từ file Excel"""

    print(f"📖 Đang đọc file: {excel_file}")

    try:
        wb = openpyxl.load_workbook(excel_file)
        sheet = wb.active

        print(f"✅ Đã mở file Excel: Sheet '{sheet.title}'")
        print(f"📋 Tổng số dòng: {sheet.max_row}")
        print(f"📋 Tổng số cột: {sheet.max_column}")

        # In ra header để xem cấu trúc
        print("\n📌 Header của file:")
        headers = []
        for col in range(1, sheet.max_column + 1):
            cell_value = sheet.cell(row=1, column=col).value
            headers.append(cell_value)
            print(f"   Cột {col}: {cell_value}")

        # Đọc tất cả dữ liệu
        packages_data = []
        print("\n📦 Dữ liệu các gói:")
        print("=" * 100)

        for row_idx in range(2, sheet.max_row + 1):  # Bắt đầu từ dòng 2 (bỏ qua header)
            row_data = {}
            has_data = False

            for col_idx, header in enumerate(headers, start=1):
                cell_value = sheet.cell(row=row_idx, column=col_idx).value
                if cell_value is not None:
                    has_data = True
                row_data[header] = cell_value

            if has_data:
                print(f"\nDòng {row_idx}: {row_data}")
                packages_data.append(row_data)

        print("=" * 100)
        print(f"\n✅ Đọc được {len(packages_data)} gói dịch vụ từ Excel\n")

        return packages_data

    except Exception as e:
        print(f"❌ Lỗi khi đọc file Excel: {str(e)}")
        import traceback
        traceback.print_exc()
        return []

if __name__ == "__main__":
    # Set UTF-8 encoding for output
    import io
    if sys.stdout.encoding != 'utf-8':
        sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

    excel_file = "D:\\sửa lại studio\\gói studio.xlsx"

    if not os.path.exists(excel_file):
        print(f"Khong tim thay file: {excel_file}")
        sys.exit(1)

    print("=" * 100)
    print("DOC DU LIEU GOI DICH VU TU EXCEL")
    print("=" * 100)
    print()

    packages = read_packages_from_excel(excel_file)

    if packages:
        print("\n" + "=" * 100)
        print(f"HOAN TAT! Doc duoc {len(packages)} goi")
        print("=" * 100)
    else:
        print("\nKhong doc duoc du lieu nao!")
