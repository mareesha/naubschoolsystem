@echo off
echo ========================================
echo NAUB Student Management System Setup
echo ========================================
echo.

echo Installing Python dependencies...
pip install -r requirements.txt

echo.
echo Running database migrations...
python manage.py makemigrations
python manage.py migrate

echo.
echo Creating superuser (optional)...
echo Press Enter to skip or type 'y' to create admin user
set /p create_user=
if /i "%create_user%"=="y" (
    python manage.py createsuperuser
)

echo.
echo Starting Django server...
echo The system will be available at: http://localhost:8000
echo API endpoints at: http://localhost:8000/api/
echo Frontend at: index.html
echo.
echo Press Ctrl+C to stop the server
echo.
python manage.py runserver

pause
