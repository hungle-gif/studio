#!/usr/bin/env python
# -*- coding: utf-8 -*-
import openpyxl
import sys
import io

# Set UTF-8 encoding
if sys.stdout.encoding != 'utf-8':
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

excel_file = "D:\\sửa lại studio\\gói studio.xlsx"

print("Đọc file Excel...")
wb = openpyxl.load_workbook(excel_file)
sheet = wb.active

print(f"\nSheet: {sheet.title}")
print(f"Max row: {sheet.max_row}, Max column: {sheet.max_column}")
print("\n" + "=" * 150)

# In ra toàn bộ dữ liệu theo dạng grid
for row in range(1, min(31, sheet.max_row + 1)):
    row_data = []
    for col in range(1, min(23, sheet.max_column + 1)):
        cell = sheet.cell(row=row, column=col)
        value = cell.value
        if value is None:
            row_data.append("")
        else:
            row_data.append(str(value)[:20])  # Limit to 20 chars

    # Only print rows with data
    if any(x for x in row_data):
        print(f"Row {row:2d}: " + " | ".join(f"{x:20s}" for x in row_data))

print("=" * 150)
