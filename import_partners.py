#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
Script để import đối tác mẫu vào hệ thống
"""
import os
import django
import sys
import uuid

# Setup Django
sys.path.insert(0, '/app')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.development')
django.setup()

from apps.partners.models import Partner

def import_partners():
    """Import danh sách đối tác mẫu"""

    # Xóa đối tác cũ (nếu có)
    Partner.objects.all().delete()
    print("✅ Đã xóa đối tác cũ")

    # Danh sách đối tác mẫu
    partners_data = [
        # Đối tác Trang Phục
        {
            "name": "Áo Cưới Luxury Bridal",
            "type": "clothing",
            "cost": "1500000",
            "contact_info": {
                "phone": "0901234567",
                "address": "123 Lê Lợi, Q.1, TP.HCM",
                "contact_person": "Chị Mai"
            },
            "notes": "Chuyên áo cưới cao cấp, nhiều mẫu đẹp",
            "rating": 4.8
        },
        {
            "name": "Áo Dài Việt",
            "type": "clothing",
            "cost": "800000",
            "contact_info": {
                "phone": "0902345678",
                "address": "456 Nguyễn Huệ, Q.1, TP.HCM",
                "contact_person": "Anh Tuấn"
            },
            "notes": "Chuyên áo dài truyền thống, áo dài cưới",
            "rating": 4.5
        },
        {
            "name": "Vest Gentleman",
            "type": "clothing",
            "cost": "1200000",
            "contact_info": {
                "phone": "0903456789",
                "address": "789 Hai Bà Trưng, Q.3, TP.HCM",
                "contact_person": "Anh Phong"
            },
            "notes": "Vest nam cao cấp, may đo theo yêu cầu",
            "rating": 4.7
        },

        # Đối tác In Ảnh
        {
            "name": "In Ảnh Chất Lượng Cao",
            "type": "printing",
            "cost": "Theo bill",
            "contact_info": {
                "phone": "0904567890",
                "address": "321 CMT8, Q.10, TP.HCM",
                "contact_person": "Anh Hùng"
            },
            "notes": "In ảnh chất lượng cao, album cưới, khung ảnh. Chi phí tính theo số lượng và kích thước",
            "rating": 4.6
        },
        {
            "name": "Album Cưới Sang Trọng",
            "type": "printing",
            "cost": "Theo bill",
            "contact_info": {
                "phone": "0905678901",
                "address": "654 Võ Văn Tần, Q.3, TP.HCM",
                "contact_person": "Chị Lan"
            },
            "notes": "Chuyên album cưới cao cấp, khung ảnh treo tường. Giá linh hoạt",
            "rating": 4.9
        },

        # Đối tác Hoa Tươi
        {
            "name": "Hoa Tươi Đà Lạt",
            "type": "flower",
            "cost": "Theo bill",
            "contact_info": {
                "phone": "0906789012",
                "address": "987 Phan Xích Long, Phú Nhuận, TP.HCM",
                "contact_person": "Chị Hương"
            },
            "notes": "Hoa tươi nhập từ Đà Lạt, giá tốt. Chi phí tùy theo mùa và loại hoa",
            "rating": 4.7
        },
        {
            "name": "Hoa Cưới Romantic",
            "type": "flower",
            "cost": "Theo bill",
            "contact_info": {
                "phone": "0907890123",
                "address": "135 Nguyễn Đình Chiểu, Q.3, TP.HCM",
                "contact_person": "Chị Thảo"
            },
            "notes": "Chuyên hoa cưới, hoa cầm tay, hoa trang trí. Tư vấn nhiệt tình",
            "rating": 4.8
        },

        # Đối tác Khác
        {
            "name": "Trang Trí Sự Kiện Luxury",
            "type": "other",
            "cost": "Theo bill",
            "contact_info": {
                "phone": "0908901234",
                "address": "246 Pasteur, Q.1, TP.HCM",
                "contact_person": "Anh Khoa"
            },
            "notes": "Trang trí backdrop, không gian chụp ảnh. Chi phí theo quy mô",
            "rating": 4.5
        },
        {
            "name": "Phụ Kiện Chụp Ảnh",
            "type": "other",
            "cost": "500000",
            "contact_info": {
                "phone": "0909012345",
                "address": "369 Cách Mạng Tháng 8, Q.10, TP.HCM",
                "contact_person": "Chị Nga"
            },
            "notes": "Cho thuê phụ kiện chụp ảnh: ô, mũ, kính, props",
            "rating": 4.4
        },
        {
            "name": "Trang Điểm Cô Dâu Pro",
            "type": "other",
            "cost": "2000000",
            "contact_info": {
                "phone": "0901112223",
                "address": "159 Lý Tự Trọng, Q.1, TP.HCM",
                "contact_person": "Chị My"
            },
            "notes": "Makeup chuyên nghiệp cho cô dâu, chú rể. Bao gồm thử makeup",
            "rating": 4.9
        }
    ]

    created_count = 0
    for partner_data in partners_data:
        partner = Partner.objects.create(
            name=partner_data["name"],
            type=partner_data["type"],
            cost=partner_data["cost"],
            contact_info=partner_data["contact_info"],
            notes=partner_data["notes"],
            rating=partner_data["rating"],
            is_active=True
        )
        created_count += 1
        cost_display = partner_data["cost"] if partner_data["cost"] != "Theo bill" else "Theo bill"
        print(f"✅ Tạo đối tác: {partner_data['name']} ({partner_data['type']}) - {cost_display}")

    print(f"\n🎉 Tổng cộng tạo {created_count} đối tác!")
    return created_count

if __name__ == "__main__":
    print("=" * 70)
    print("IMPORT DỮ LIỆU ĐỐI TÁC MẪU")
    print("=" * 70)

    print("\n📋 Import đối tác...")
    count = import_partners()

    print("\n" + "=" * 70)
    print(f"✅ HOÀN TẤT! Đã tạo {count} đối tác")
    print("=" * 70)
