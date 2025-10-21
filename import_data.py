#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Script để import nhân viên và gói dịch vụ từ hệ thống cũ vào PostgreSQL
"""
import os
import django
import sys
import uuid
from decimal import Decimal

# Setup Django
sys.path.insert(0, '/app')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.development')
django.setup()

from apps.employees.models import Employee
from apps.packages.models import Package

def import_employees():
    """Import danh sách nhân viên từ hệ thống cũ"""

    # Xóa nhân viên cũ (nếu có)
    Employee.objects.all().delete()
    print("✅ Đã xóa nhân viên cũ")

    # Danh sách Photographers/Retouch (18 người)
    photographers = [
        "Minh Anh", "Đức", "Chiến", "Tú", "Vũ Linh", "Công",
        "Tuấn Anh", "Đạt", "Nam Ng", "Uy", "Dũng", "Tiến",
        "Hiếu", "Ryan Trần", "Hồng Hạnh", "Thư", "Kiệt", "Quế Linh"
    ]

    # Danh sách Makeup Artists (5 người)
    makeup_artists = [
        "Jiang Minh", "Thùy Phương", "Đinh Vân", "Linh Bùi", "Ngọc"
    ]

    # Danh sách Sales (2 người)
    sales = [
        "Bạc Hà", "Dương"
    ]

    created_count = 0

    # Tạo Photographers
    for name in photographers:
        employee = Employee.objects.create(
            name=name,
            role="Photo/Retouch",
            skills=["Chụp chính", "Chụp phụ", "Retouch"],
            email=f"{name.lower().replace(' ', '')}@studio.com",
            phone=f"090{created_count:07d}",
            base_salary=Decimal("8000000"),  # 8 triệu base
            is_active=True,
            default_rates={
                'main_photo': 500000,
                'assist_photo': 300000,
                'retouch': 50000,
                'makeup': 0
            }
        )
        created_count += 1
        print(f"✅ Tạo Photographer: {name}")

    # Tạo Makeup Artists
    for name in makeup_artists:
        employee = Employee.objects.create(
            name=name,
            role="Makeup Artist",
            skills=["Makeup"],
            email=f"{name.lower().replace(' ', '')}@studio.com",
            phone=f"090{created_count:07d}",
            base_salary=Decimal("7000000"),  # 7 triệu base
            is_active=True,
            default_rates={
                'main_photo': 0,
                'assist_photo': 0,
                'retouch': 0,
                'makeup': 400000
            }
        )
        created_count += 1
        print(f"✅ Tạo Makeup Artist: {name}")

    # Tạo Sales
    for name in sales:
        employee = Employee.objects.create(
            name=name,
            role="Sales",
            skills=["Sales", "Tư vấn khách hàng"],
            email=f"{name.lower().replace(' ', '')}@studio.com",
            phone=f"090{created_count:07d}",
            base_salary=Decimal("5000000"),  # 5 triệu base
            is_active=True,
            default_rates={
                'main_photo': 0,
                'assist_photo': 0,
                'retouch': 0,
                'makeup': 0
            }
        )
        created_count += 1
        print(f"✅ Tạo Sales: {name}")

    print(f"\n🎉 Tổng cộng tạo {created_count} nhân viên!")
    return created_count

def import_packages():
    """Import danh sách gói dịch vụ từ hệ thống cũ"""

    # Xóa gói cũ (nếu có)
    Package.objects.all().delete()
    print("✅ Đã xóa gói dịch vụ cũ")

    # Danh sách gói từ file cũ
    packages_data = [
        {
            "name": "Gói Basic",
            "category": "couple",
            "price": Decimal("5000000"),
            "description": "Gói chụp cơ bản cho studio",
            "details": {
                "photo": 1,
                "makeup": 1,
                "assistant": 0,
                "retouch": 50,
                "time": "3-4 giờ",
                "location": "Studio",
                "retouch_photos": 50,
                "extra_services": ["Makeup cơ bản", "50 ảnh retouch"]
            },
            "includes": [
                "Chụp tại studio",
                "1 Makeup artist",
                "1 Photographer chính",
                "50 ảnh retouch",
                "Thời gian: 3-4 giờ"
            ]
        },
        {
            "name": "Gói Standard",
            "category": "couple",
            "price": Decimal("10000000"),
            "description": "Gói chụp tiêu chuẩn",
            "details": {
                "photo": 1,
                "makeup": 1,
                "assistant": 1,
                "retouch": 100,
                "time": "4-5 giờ",
                "location": "Studio + 1 ngoại cảnh",
                "retouch_photos": 100,
                "extra_services": ["Makeup cao cấp", "100 ảnh retouch", "1 địa điểm ngoại cảnh"]
            },
            "includes": [
                "Chụp studio + 1 ngoại cảnh",
                "1 Makeup artist",
                "1 Photographer chính + 1 phụ",
                "100 ảnh retouch",
                "Thời gian: 4-5 giờ"
            ]
        },
        {
            "name": "Gói Premium",
            "category": "wedding",
            "price": Decimal("20000000"),
            "description": "Gói chụp cao cấp",
            "details": {
                "photo": 2,
                "makeup": 1,
                "assistant": 1,
                "retouch": 150,
                "time": "6-8 giờ",
                "location": "Studio + 2 ngoại cảnh cao cấp",
                "retouch_photos": 150,
                "extra_services": ["Makeup chuyên nghiệp", "150 ảnh retouch", "2 địa điểm ngoại cảnh", "Album cao cấp"]
            },
            "includes": [
                "Chụp studio + 2 ngoại cảnh cao cấp",
                "1 Makeup artist chuyên nghiệp",
                "2 Photographer + 1 phụ",
                "150 ảnh retouch",
                "Album cao cấp",
                "Thời gian: 6-8 giờ"
            ]
        },
        {
            "name": "Gói Luxury",
            "category": "wedding",
            "price": Decimal("35000000"),
            "description": "Gói chụp sang trọng nhất",
            "details": {
                "photo": 2,
                "makeup": 2,
                "assistant": 2,
                "retouch": 200,
                "time": "1-2 ngày",
                "location": "Studio + 3 địa điểm đặc biệt (resort, biển, rừng...)",
                "retouch_photos": 200,
                "extra_services": ["Makeup & hair chuyên nghiệp", "200 ảnh retouch", "3 địa điểm cao cấp", "Album luxury", "Video highlight"]
            },
            "includes": [
                "Chụp studio + 3 địa điểm đặc biệt",
                "2 Makeup & hair artist",
                "2 Photographer + 2 phụ",
                "200 ảnh retouch",
                "Album luxury",
                "Video highlight",
                "Thời gian: 1-2 ngày"
            ]
        },
        {
            "name": "Gói Tùy Chỉnh",
            "category": "other",
            "price": Decimal("0"),
            "description": "Gói chụp tùy chỉnh theo yêu cầu khách hàng",
            "details": {
                "photo": 0,
                "makeup": 0,
                "assistant": 0,
                "retouch": 0,
                "time": "Linh hoạt",
                "location": "Theo yêu cầu",
                "retouch_photos": 0,
                "extra_services": ["Tùy chỉnh theo nhu cầu"]
            },
            "includes": [
                "Linh hoạt theo yêu cầu khách hàng",
                "Thời gian và địa điểm tùy chỉnh",
                "Số lượng ảnh tùy chỉnh"
            ]
        }
    ]

    created_count = 0
    for pkg_data in packages_data:
        package = Package.objects.create(
            name=pkg_data["name"],
            category=pkg_data["category"],
            price=pkg_data["price"],
            description=pkg_data["description"],
            details=pkg_data["details"],
            includes=pkg_data["includes"],
            is_active=True
        )
        created_count += 1
        print(f"✅ Tạo gói: {pkg_data['name']} - {pkg_data['price']:,} VNĐ")

    print(f"\n🎉 Tổng cộng tạo {created_count} gói dịch vụ!")
    return created_count

if __name__ == "__main__":
    print("=" * 60)
    print("IMPORT DỮ LIỆU TỪ HỆ THỐNG CŨ")
    print("=" * 60)

    print("\n📋 Bước 1: Import nhân viên...")
    emp_count = import_employees()

    print("\n📦 Bước 2: Import gói dịch vụ...")
    pkg_count = import_packages()

    print("\n" + "=" * 60)
    print("✅ HOÀN TẤT IMPORT DỮ LIỆU!")
    print(f"   - {emp_count} nhân viên")
    print(f"   - {pkg_count} gói dịch vụ")
    print("=" * 60)
