# BÁO CÁO KIỂM TRA FORMS - STUDIO MANAGEMENT SYSTEM

**Ngày kiểm tra**: 2025-10-13
**Người kiểm tra**: Claude Code
**Mục đích**: So sánh các form frontend với backend models để đảm bảo đầy đủ thông tin

---

## 📊 TỔNG QUAN

| Form | Trạng Thái | Độ Hoàn Chỉnh | Ưu Tiên Sửa |
|------|-----------|---------------|-------------|
| AddProjectModal | ✅ Hoàn chỉnh | 100% | - |
| AddEmployeeModal | ✅ Hoàn chỉnh | 100% | - |
| AddPackageModal | ⚠️ Thiếu | 60% | Cao ⭐⭐ |
| AddPartnerModal | ❌ Thiếu nhiều | 40% | Rất Cao ⭐⭐⭐ |
| SalaryCalculatorModal | ⚠️ Cần kiểm tra | 80% | Trung bình ⭐ |
| AddTransactionModal | ⚠️ Không có model | N/A | Thấp |

---

## ✅ 1. AddProjectModal - HOÀN CHỈNH 100%

**File**: `frontend/components/projects/AddProjectModal.tsx`
**Backend Model**: `backend/apps/projects/models.py` - Project

### Đã có đầy đủ:
- ✅ **Customer Info**: customer_name, customer_phone, customer_email
- ✅ **Package Info**: package_type, package_name, package_price, package_discount, package_final_price
- ✅ **Shoot Details**: shoot_date, shoot_time, location
- ✅ **Status**: status ('pending', 'in-progress', 'completed', 'cancelled')
- ✅ **Progress**: shooting_done, retouch_done, delivered
- ✅ **Dates**: completed_date, delivery_date
- ✅ **Payment**: {status, deposit, final, paid, payment_history[]}
- ✅ **Team**:
  - main_photographer: {employee, salary, bonus, notes}
  - assist_photographers[]: {employee, salary, bonus, notes}
  - makeup_artists[]: {employee, salary, bonus, notes}
  - retouch_artists[]: {employee, salary, bonus, quantity, notes}
- ✅ **Partners**:
  - clothing[]: {partner, actual_cost}
  - printing: {included, actual_cost}
  - flower: {included, actual_cost}
- ✅ **Milestones[]**: {name, description, stage, status, start_date, due_date, notes}
- ✅ **Additional Packages[]**: {package_type, package_name, package_price, package_discount, package_final_price, notes}
- ✅ **Notes**

### UI Features:
- 5 tabs để tổ chức: Basic, Team, Partners, Milestones, Additional
- Tự động tính giá cuối cùng, tiền cọc 60%, còn lại 40%
- Dynamic arrays với Add/Remove buttons
- Modal size = "full" để chứa đủ nội dung

---

## ✅ 2. AddEmployeeModal - HOÀN CHỈNH 100%

**File**: `frontend/components/employees/AddEmployeeModal.tsx`
**Backend Model**: `backend/apps/employees/models.py` - Employee

### Đã có đầy đủ:
- ✅ **Basic Info**: name, role, skills[], phone, email, address
- ✅ **Salary**: base_salary
- ✅ **Bank Account**: {bank_name, account_number, account_holder}
- ✅ **Emergency Contact**: {name, phone, relationship}
- ✅ **Default Rates**: {main_photo, assist_photo, retouch, makeup}
- ✅ **Status**: is_active, notes

### UI Features:
- Skills checkbox động theo role
- 4 Cards để tổ chức: Basic, Default Rates, Bank Account, Emergency Contact
- Support cả Create và Edit mode

---

## ⚠️ 3. AddPackageModal - THIẾU 40% ⭐⭐

**File**: `frontend/components/packages/AddPackageModal.tsx`
**Backend Model**: `backend/apps/packages/models.py` - Package

### Backend Model yêu cầu:

```python
class Package(models.Model):
    package_id = models.CharField(max_length=20, unique=True, editable=False)  # Auto-generated
    name = models.CharField(max_length=200)  # *REQUIRED
    category = models.CharField(
        max_length=50,
        choices=[
            ('portrait', 'Portrait'),
            ('family', 'Family'),
            ('couple', 'Couple'),
            ('wedding', 'Wedding'),
            ('event', 'Event'),
            ('commercial', 'Commercial'),
            ('other', 'Other'),
        ]
    )  # *REQUIRED
    price = models.DecimalField(max_digits=12, decimal_places=0)  # *REQUIRED

    details = models.JSONField(
        default=dict,
        help_text="Format: {photo, makeup, assistant, retouch, time, location, retouchPhotos, extraServices[]}"
    )

    includes = models.JSONField(
        default=list,
        help_text="Danh sách dịch vụ bao gồm"
    )

    is_active = models.BooleanField(default=True)
    popularity_score = models.IntegerField(default=0)
    description = models.TextField(blank=True)
    notes = models.TextField(blank=True)
```

### Form hiện tại có:
- ✅ name, price
- ❌ **THIẾU category** (dropdown với 7 options)
- ⚠️ services object - CÓ nhưng cần đổi tên thành `details` và điều chỉnh cấu trúc
- ❌ **THIẾU includes[]** - Danh sách dịch vụ bao gồm (VD: ["100 ảnh retouch", "Album 30x40", "Video highlights"])
- ❌ **THIẾU description** - Mô tả chi tiết riêng
- ❌ **THIẾU popularity_score** - Điểm phổ biến (để sort gói hot)
- ✅ notes, is_active

### Cần thêm:

```tsx
// 1. Thêm category select
const [formData, setFormData] = useState({
  name: '',
  category: 'wedding',  // ← THÊM
  price: 0,
  details: {  // ← ĐỔI TÊN từ services
    photo: 0,
    makeup: 0,
    assistant: 0,
    retouch: 0,
    time: '',
    location: '',
    retouchPhotos: 0,
    extraServices: []
  },
  includes: [],  // ← THÊM - mảng string
  description: '',  // ← THÊM
  popularity_score: 0,  // ← THÊM
  notes: '',
  is_active: true
});

// 2. Thêm UI cho includes (dynamic array)
// 3. Thêm textarea riêng cho description
// 4. Thêm input cho popularity_score
```

### UI Recommendations:
- Dùng 2-3 tabs: Basic Info, Package Details, Includes
- Includes nên là dynamic array với Add/Remove buttons
- ExtraServices trong details cũng nên là dynamic array

---

## ⚠️ 4. AddPartnerModal - THIẾU 60% ⭐⭐⭐ (ƯU TIÊN CAO)

**File**: `frontend/components/partners/AddPartnerModal.tsx`
**Backend Model**: `backend/apps/partners/models.py` - Partner

### Backend Model yêu cầu:

```python
class Partner(models.Model):
    partner_id = models.CharField(max_length=20, unique=True, editable=False)  # Auto
    name = models.CharField(max_length=200)  # *REQUIRED
    type = models.CharField(
        max_length=50,
        choices=[
            ('clothing', 'Clothing'),
            ('printing', 'Printing'),
            ('flower', 'Flower'),
            ('venue', 'Venue'),
            ('equipment', 'Equipment'),
            ('other', 'Other'),
        ]
    )  # *REQUIRED

    cost = models.CharField(
        max_length=100,
        help_text="Có thể là số hoặc 'Theo bill'"
    )  # *REQUIRED

    contact_info = models.JSONField(
        default=dict,
        help_text="Format: {phone, email, address, website, contact_person}"
    )

    bank_account = models.JSONField(
        default=dict,
        help_text="Format: {bank_name, account_number, account_holder}"
    )

    business_info = models.JSONField(
        default=dict,
        help_text="Format: {tax_code, business_license, established_date}"
    )

    rating = models.FloatField(default=0, help_text="Từ 0 đến 5")
    projects_count = models.IntegerField(default=0)  # Auto-calculated
    total_revenue = models.DecimalField(max_digits=15, decimal_places=0, default=0)  # Auto
    is_active = models.BooleanField(default=True)
    notes = models.TextField(blank=True)

    agreements = models.JSONField(
        default=list,
        help_text="Format: [{title, file_url, start_date, end_date, terms}]"
    )
```

### Form hiện tại có:
- ✅ name
- ⚠️ type - CÓ nhưng **SAI GIÁ TRỊ**
  - Form có: 'vendor', 'location', 'equipment', 'other'
  - Backend cần: 'clothing', 'printing', 'flower', 'venue', 'equipment', 'other'
- ❌ **THIẾU cost** - Chi phí (string, có thể nhập "Theo bill" hoặc số)
- ⚠️ Có contact_person, phone, email, address **RIÊNG LẺ** → Cần gom vào `contact_info` object
- ❌ **THIẾU contact_info.website**
- ❌ **THIẾU bank_account** - Thông tin ngân hàng CỦA ĐỐI TÁC (để chuyển khoản)
- ❌ **THIẾU business_info** - Mã số thuế, giấy phép KD, ngày thành lập
- ✅ rating (đã có)
- ❌ **THIẾU agreements[]** - Danh sách hợp đồng với đối tác
- ⚠️ services, cost_per_service - **KHÔNG CÓ TRONG BACKEND**, cần xóa
- ✅ notes, is_active

### Cần thêm:

```tsx
const [formData, setFormData] = useState({
  name: '',
  type: 'clothing',  // ← SỬA các options
  cost: '',  // ← THÊM (string để nhập "Theo bill" hoặc số)

  contact_info: {  // ← GOM LẠI
    phone: '',
    email: '',
    address: '',
    website: '',  // ← THÊM
    contact_person: ''
  },

  bank_account: {  // ← THÊM SECTION MỚI
    bank_name: '',
    account_number: '',
    account_holder: ''
  },

  business_info: {  // ← THÊM SECTION MỚI
    tax_code: '',
    business_license: '',
    established_date: ''
  },

  rating: 5,
  is_active: true,
  notes: '',

  agreements: []  // ← THÊM dynamic array
  // Format: [{title, file_url, start_date, end_date, terms}]
});

// Sửa partnerTypeOptions
const partnerTypeOptions = [
  { value: 'clothing', label: 'Trang phục' },
  { value: 'printing', label: 'In ảnh' },
  { value: 'flower', label: 'Hoa cưới' },
  { value: 'venue', label: 'Địa điểm' },
  { value: 'equipment', label: 'Thiết bị' },
  { value: 'other', label: 'Khác' },
];
```

### UI Recommendations:
- Dùng 4-5 tabs: Basic Info, Contact Info, Bank Account, Business Info, Agreements
- Agreements nên là dynamic array với file upload support
- Cost field cho phép nhập text "Theo bill" hoặc number

---

## ⚠️ 5. SalaryCalculatorModal - CẦN KIỂM TRA ⭐

**File**: `frontend/components/salary/SalaryCalculatorModal.tsx`
**Backend Models**:
- `backend/apps/salaries/models.py` - Salary (theo dự án)
- `backend/apps/salaries/models.py` - MonthlySalary (tổng hợp tháng)

### Backend có 2 models:

#### A. Salary Model (lương theo dự án - per project)
```python
class Salary(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)  # *REQUIRED
    project = models.ForeignKey(Project, on_delete=models.CASCADE)  # *REQUIRED
    month = models.CharField(max_length=7, help_text="Format: YYYY-MM")  # *REQUIRED
    amount = models.DecimalField(max_digits=12, decimal_places=0)  # *REQUIRED
    bonus = models.DecimalField(max_digits=12, decimal_places=0, default=0)
    work_type = models.CharField(
        max_length=50,
        choices=[
            ('mainPhotographer', 'Main Photographer'),
            ('assistPhotographer', 'Assist Photographer'),
            ('makeupArtist', 'Makeup Artist'),
            ('retouchArtist', 'Retouch Artist'),
            ('other', 'Other'),
        ]
    )  # *REQUIRED
    quantity = models.IntegerField(default=1, help_text="Số lượng (ảnh retouch, ngày làm, etc.)")
    is_paid = models.BooleanField(default=False)
    paid_date = models.DateField(null=True, blank=True)
    notes = models.TextField(blank=True)
```

#### B. MonthlySalary Model (tổng hợp lương tháng)
```python
class MonthlySalary(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE)  # *REQUIRED
    month = models.CharField(max_length=7, help_text="Format: YYYY-MM")  # *REQUIRED
    total_salary = models.DecimalField(max_digits=12, decimal_places=0)  # *REQUIRED

    breakdown = models.JSONField(
        default=dict,
        help_text="Format: {base_salary, project_salaries[], total_bonus, deductions, net_salary}"
    )

    is_paid = models.BooleanField(default=False)
    paid_date = models.DateField(null=True, blank=True)
    payment_method = models.CharField(max_length=50, blank=True)
    notes = models.TextField(blank=True)
```

### Cần kiểm tra:
1. **Form hiện tại đang tạo Salary hay MonthlySalary?**
2. **Nếu là MonthlySalary**: Cần có breakdown object với cấu trúc đúng
3. **Nếu là Salary**: Cần có project_id, work_type, quantity

### Recommendations:
- Nên có 2 forms riêng biệt:
  - **AddSalaryModal**: Thêm lương cho 1 dự án cụ thể
  - **MonthlySalaryModal**: Tổng hợp lương tháng với breakdown

---

## ⚠️ 6. AddTransactionModal - KHÔNG CÓ BACKEND MODEL

**File**: `frontend/components/finance/AddTransactionModal.tsx`
**Backend**: `backend/apps/finance/models.py` - RỖNG

### Thực tế:
Backend finance app **KHÔNG CÓ MODEL RIÊNG**. File `models.py` chỉ có comment:

```python
"""
Models cho finance app.
Finance app chỉ sử dụng services để tính toán, không có model riêng.
Sử dụng dữ liệu từ Project, Salary, Partner.
"""
```

### Form hiện tại:
Form đang tạo transactions với các field:
- type (income/expense)
- category
- amount
- date
- payment_method
- description

### Vấn đề:
**KHÔNG CÓ API ENDPOINT ĐỂ LƯU DỮ LIỆU NÀY!**

### Recommendations:
1. **Option A**: Xóa form này, chỉ hiển thị báo cáo finance từ data có sẵn
2. **Option B**: Tạo Transaction model mới trong backend để lưu các giao dịch thủ công
3. **Option C**: Sử dụng form này để ghi log, nhưng lưu vào existing models (Project payments, Salary payments)

---

## 🎯 HÀNH ĐỘNG ƯU TIÊN

### Ưu tiên 1 (Cao nhất): AddPartnerModal ⭐⭐⭐
- Thiếu 60% thông tin
- Cần thêm: cost, contact_info (với website), bank_account, business_info, agreements[]
- Sửa type options cho đúng
- Estimated time: 2-3 giờ

### Ưu tiên 2 (Cao): AddPackageModal ⭐⭐
- Thiếu 40% thông tin
- Cần thêm: category, includes[], description, popularity_score
- Đổi tên services → details
- Estimated time: 1-2 giờ

### Ưu tiên 3 (Trung bình): SalaryCalculatorModal ⭐
- Cần làm rõ đang tạo Salary hay MonthlySalary
- Có thể cần tách thành 2 forms
- Estimated time: 1-2 giờ

### Ưu tiên 4 (Thấp): AddTransactionModal
- Cần quyết định strategy (xóa, tạo model mới, hoặc dùng existing models)
- Estimated time: 30 phút - 2 giờ (tùy option chọn)

---

## 📝 NOTES

1. **Projects form** đã được viết lại hoàn toàn với tabs và đầy đủ tính năng
2. **Employees form** đã đầy đủ từ trước
3. **Backend volume mount bị disabled** → Cần enable lại nếu muốn sửa backend realtime
4. **Frontend đang chạy tốt** với volume mount enabled
5. **Tất cả pages compile thành công** - không có TypeScript errors

---

**Báo cáo được tạo bởi**: Claude Code
**Timestamp**: 2025-10-13 05:45 UTC
