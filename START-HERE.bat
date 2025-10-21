@echo off
chcp 65001 >nul
echo ========================================
echo    KHỞI CHẠY DỰ ÁN STUDIO MANAGER
echo ========================================
echo.

echo [1/6] Kiểm tra Python...
python --version
if errorlevel 1 (
    echo KHÔNG TÌM THẤY PYTHON! Vui lòng cài đặt Python 3.10+
    pause
    exit /b 1
)

echo.
echo [2/6] Tạo virtual environment...
cd backend
if not exist venv (
    python -m venv venv
    echo Virtual environment đã được tạo!
) else (
    echo Virtual environment đã tồn tại!
)

echo.
echo [3/6] Cài đặt dependencies cơ bản...
venv\Scripts\python.exe -m pip install --quiet Django django-ninja django-cors-headers python-dotenv pydantic PyJWT bcrypt pillow

echo.
echo [4/6] Tạo database...
if not exist db.sqlite3 (
    venv\Scripts\python.exe manage.py makemigrations
    venv\Scripts\python.exe manage.py migrate
    echo Database đã được tạo!
) else (
    echo Database đã tồn tại!
)

echo.
echo ========================================
echo    CÀI ĐẶT THÀNH CÔNG!
echo ========================================
echo.
echo Bước tiếp theo:
echo 1. Tạo admin user: run-create-user.bat
echo 2. Khởi chạy backend: run-backend.bat
echo 3. Khởi chạy frontend: run-frontend.bat
echo.
pause
