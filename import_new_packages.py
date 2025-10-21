#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Script để import gói dịch vụ mới từ file Excel vào PostgreSQL
"""
import os
import django
import sys
import uuid
from decimal import Decimal
import openpyxl

# Setup Django
sys.path.insert(0, '/app')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.development')
django.setup()

from apps.packages.models import Package

def parse_packages_from_excel(excel_file):
    """Parse gói dịch vụ từ file Excel"""

    wb = openpyxl.load_workbook(excel_file)
    sheet = wb.active

    packages = []

    # Định nghĩa các nhóm gói theo cột
    # Group 1: Chân dung (columns 2-4)
    packages.extend(parse_package_group(sheet, "Chân dung", [2, 3, 4], 11))

    # Group 2: Gia đình (columns 7-8)
    packages.extend(parse_package_group(sheet, "Gia đình", [7, 8], 11))

    # Group 3: Couple (columns 11-12)
    packages.extend(parse_package_group(sheet, "Couple", [11, 12], 11))

    # Group 4: Nửa ngày (columns 15-16)
    packages.extend(parse_package_group(sheet, "Nửa ngày", [15, 16], 11))

    # Group 5: Đồng hành (column 19)
    packages.extend(parse_package_group(sheet, "Đồng hành", [19], 11))

    # Group 6: Tối ưu (column 22)
    packages.extend(parse_package_group(sheet, "Tối ưu", [22], 11))

    # Group 7: Stu (column 2)
    packages.extend(parse_package_group(sheet, "Stu", [2], 22))

    # Group 8: Ngoại thành (column 7)
    packages.extend(parse_package_group(sheet, "Ngoại thành", [7], 22))

    # Group 9: Miền Bắc (column 11)
    packages.extend(parse_package_group(sheet, "Miền Bắc", [11], 22))

    # Group 10: Miền Nam (column 15)
    packages.extend(parse_package_group(sheet, "Miền Nam", [15], 22))

    return packages

def parse_package_group(sheet, category, columns, start_row):
    """Parse một nhóm gói từ các cột"""
    packages = []

    for col in columns:
        # Đọc tên gói từ row 12 (start_row + 1)
        package_name = sheet.cell(row=start_row + 1, column=col).value
        if not package_name:
            continue

        # Đọc thông tin
        photo = sheet.cell(row=start_row + 2, column=col).value or 0
        makeup = sheet.cell(row=start_row + 3, column=col).value or 0
        assist = sheet.cell(row=start_row + 4, column=col).value or 0
        time = sheet.cell(row=start_row + 5, column=col).value or "N/A"
        location = sheet.cell(row=start_row + 6, column=col).value or "N/A"
        retouch = sheet.cell(row=start_row + 7, column=col).value or "0"
        payment_schedule = sheet.cell(row=start_row + 8, column=col).value or "60-40"

        # Tính giá từ tên gói (VD: "Gói 2tr990" -> 2990000)
        price = extract_price_from_name(package_name)

        package_data = {
            "name": f"{category} - {package_name}",
            "code": package_name.replace(" ", "_").upper(),
            "category": map_category(category),
            "price": price,
            "photo": photo,
            "makeup": makeup,
            "assist": assist,
            "time": str(time),
            "location": str(location),
            "retouch": str(retouch),
            "payment_schedule": str(payment_schedule)
        }

        packages.append(package_data)

    return packages

def extract_price_from_name(name):
    """Trích xuất giá từ tên gói"""
    import re
    # Tìm pattern "2tr990", "10tr990", etc.
    match = re.search(r'(\d+)tr(\d+)', name.lower())
    if match:
        millions = int(match.group(1))
        thousands = int(match.group(2))
        return Decimal(millions * 1000000 + thousands * 1000)
    return Decimal(0)

def map_category(category_name):
    """Map category name to database category"""
    category_map = {
        "Chân dung": "portrait",
        "Gia đình": "family",
        "Couple": "couple",
        "Nửa ngày": "wedding",
        "Đồng hành": "wedding",
        "Tối ưu": "wedding",
        "Stu": "wedding",
        "Ngoại thành": "wedding",
        "Miền Bắc": "wedding",
        "Miền Nam": "wedding"
    }
    return category_map.get(category_name, "other")

def import_packages_to_db(excel_file):
    """Import gói vào database"""

    print("=" * 80)
    print("IMPORT GÓI DỊCH VỤ MỚI TỪ EXCEL")
    print("=" * 80)

    # Xóa gói cũ
    old_count = Package.objects.count()
    Package.objects.all().delete()
    print(f"\n✅ Đã xóa {old_count} gói cũ")

    # Parse từ Excel
    print("\n📖 Đang đọc file Excel...")
    packages_data = parse_packages_from_excel(excel_file)
    print(f"✅ Parse được {len(packages_data)} gói từ Excel")

    # Import vào database
    print("\n📦 Đang import vào database...")
    created_count = 0

    for pkg_data in packages_data:
        try:
            package = Package.objects.create(
                name=pkg_data["name"],
                category=pkg_data["category"],
                price=pkg_data["price"],
                description=f"Gói {pkg_data['category']} - {pkg_data['time']} - {pkg_data['location']}",
                details={
                    "photo": pkg_data["photo"],
                    "makeup": pkg_data["makeup"],
                    "assistant": pkg_data["assist"],
                    "time": pkg_data["time"],
                    "location": pkg_data["location"],
                    "retouch": pkg_data["retouch"],
                    "payment_schedule": pkg_data["payment_schedule"]
                },
                includes=[
                    f"Photographer: {pkg_data['photo']}k",
                    f"Makeup: {pkg_data['makeup']}k",
                    f"Assistant: {pkg_data['assist']}k",
                    f"Thời gian: {pkg_data['time']}",
                    f"Địa điểm: {pkg_data['location']}",
                    f"Retouch: {pkg_data['retouch']}"
                ],
                is_active=True
            )
            created_count += 1
            print(f"  ✅ {pkg_data['name']} - {pkg_data['price']:,.0f} VNĐ")
        except Exception as e:
            print(f"  ❌ Lỗi tạo gói {pkg_data['name']}: {str(e)}")

    print("\n" + "=" * 80)
    print(f"✅ HOÀN TẤT! Đã tạo {created_count}/{len(packages_data)} gói")
    print("=" * 80)

    return created_count

if __name__ == "__main__":
    excel_file = "/app/gói studio.xlsx"

    if not os.path.exists(excel_file):
        print(f"❌ Không tìm thấy file: {excel_file}")
        sys.exit(1)

    import_packages_to_db(excel_file)
