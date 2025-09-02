# NAUB Student Management System

A comprehensive web-based student management system built with Django backend and modern HTML/CSS/JavaScript frontend.

## Features

### 🎯 Core Functionality
- **Create Students**: Add new students with ID, name, department, and course
- **View Students**: Display all students in a responsive table format
- **Edit Students**: Update existing student information through modal forms
- **Delete Students**: Remove students with confirmation dialogs
- **Search Students**: Real-time search across all student fields

### 🎨 User Interface
- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Elements**: Smooth animations, hover effects, and transitions
- **Navigation**: Fixed navigation bar with smooth scrolling sections

### 🚀 Technical Features
- **RESTful API**: Full CRUD operations via Django REST Framework
- **Real-time Updates**: Immediate UI updates after database operations
- **Error Handling**: Comprehensive error messages and loading states
- **Keyboard Shortcuts**: Escape to close modals, Ctrl/Cmd+K for search

## Project Structure

```
naubschoolsystem/
├── assets/
│   ├── css/
│   │   └── index.css          # Main stylesheet
│   └── js/
│       └── index.js           # Main JavaScript functionality
├── system/                     # Django app
│   ├── models.py              # Student model
│   ├── views.py               # API views
│   ├── serializers.py         # Data serializers
│   └── urls.py                # API endpoints
├── index.html                 # Main frontend page
├── manage.py                  # Django management
└── README.md                  # This file
```

## Setup Instructions

### 1. Backend Setup (Django)

1. **Install Dependencies**
   ```bash
   pip install django djangorestframework django-cors-headers
   ```

2. **Run Migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

3. **Create Superuser** (Optional)
   ```bash
   python manage.py createsuperuser
   ```

4. **Start Django Server**
   ```bash
   python manage.py runserver
   ```

### 2. Frontend Setup

1. **Open `index.html`** in your web browser
2. **Update API URL** in `assets/js/index.js` if needed:
   ```javascript
   const API_BASE_URL = 'http://localhost:8000/api';
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students/` | Retrieve all students |
| POST | `/api/students/` | Create new student |
| GET | `/api/students/<id>/` | Retrieve specific student |
| PUT | `/api/students/<id>/` | Update specific student |
| DELETE | `/api/students/<id>/` | Delete specific student |

## Student Model Fields

- **id**: Auto-incrementing integer (Primary Key)
- **matric_no**: Matriculation Number (max 13 characters, unique)
- **name**: Full name (max 200 characters)
- **department**: Department name
- **course**: Course name
- **created_at**: Timestamp (auto-generated)

## Usage Guide

### Adding a Student
1. Navigate to the Students section
2. Fill out the form with student details
3. Click "Add Student"
4. Student appears in the table immediately

### Editing a Student
1. Click the "Edit" button on any student row
2. Modify the information in the modal
3. Click "Update Student"
4. Changes are reflected in real-time

### Deleting a Student
1. Click the "Delete" button on any student row
2. Confirm deletion in the dialog
3. Student is removed from the system

### Searching Students
- Use the search box to filter students by any field
- Search is case-insensitive and updates in real-time

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## Mobile Responsiveness

The system is fully responsive and includes:
- Mobile-first navigation menu
- Responsive table layouts
- Touch-friendly buttons and forms
- Optimized spacing for small screens

## Customization

### Colors
Update the CSS variables in `assets/css/index.css`:
```css
:root {
    --primary-color: #007bff;
    --secondary-color: #6c757d;
    --success-color: #28a745;
    --danger-color: #dc3545;
}
```

### API Configuration
Modify the API base URL in `assets/js/index.js`:
```javascript
const API_BASE_URL = 'your-api-endpoint';
```

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Install `django-cors-headers`
   - Add to `INSTALLED_APPS` and `MIDDLEWARE`

2. **API Connection Failed**
   - Check if Django server is running
   - Verify API URL in JavaScript file
   - Check browser console for errors

3. **Students Not Loading**
   - Verify database migrations
   - Check Django admin for data
   - Review API endpoint configuration

## Development

### Adding New Features
1. Update Django models if needed
2. Add new API endpoints
3. Extend frontend JavaScript
4. Update CSS for new UI elements

### Testing
- Test all CRUD operations
- Verify mobile responsiveness
- Check browser compatibility
- Test error handling scenarios

## License

This project is created for educational purposes at NAUB.

## Support

For technical support or questions, please refer to the Django documentation or contact your system administrator.

---

**Built with ❤️ using Django, HTML5, CSS3, and JavaScript ES6+**
