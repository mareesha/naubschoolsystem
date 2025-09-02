// Global variables
let students = [];
let currentStudentId = null;

// API Base URL - Update this to match your Django server
const API_BASE_URL = 'http://127.0.0.1:8000/api';

// DOM Elements
const studentForm = document.getElementById('studentForm');
const studentsTableBody = document.getElementById('studentsTableBody');
const searchInput = document.getElementById('searchInput');
const editModal = document.getElementById('editModal');
const deleteModal = document.getElementById('deleteModal');
const editForm = document.getElementById('editForm');
const confirmDeleteBtn = document.getElementById('confirmDelete');
const deleteStudentName = document.getElementById('deleteStudentName');

// Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load students on page load
    loadStudents();
    
    // Set up event listeners
    setupEventListeners();
    
    // Set up navigation
    setupNavigation();
    
    // Set up smooth scrolling
    setupSmoothScrolling();
}

function setupEventListeners() {
    // Form submission
    studentForm.addEventListener('submit', handleAddStudent);
    
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Modal close events
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            closeEditModal();
            closeDeleteModal();
        });
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === editModal) {
            closeEditModal();
        }
        if (event.target === deleteModal) {
            closeDeleteModal();
        }
    });
    
    // Edit form submission
    editForm.addEventListener('submit', handleEditStudent);
    
    // Confirm delete
    confirmDeleteBtn.addEventListener('click', handleDeleteStudent);
}

function setupNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Active navigation highlighting
    window.addEventListener('scroll', highlightActiveNav);
}

function setupSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function highlightActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// API Functions
async function loadStudents() {
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/students/`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        students = await response.json();
        displayStudents(students);
        showLoading(false);
    } catch (error) {
        console.error('Error loading students:', error);
        showError('Failed to load students. Please check your connection.');
        showLoading(false);
    }
}

async function handleAddStudent(e) {
    e.preventDefault();
    
    const formData = new FormData(studentForm);
    const matricNo = formData.get('matric_no');
    
    // Check if matric_no already exists
    if (students.some(student => student.matric_no === matricNo)) {
        showError('A student with this Matric Number already exists!');
        return;
    }
    
    const studentData = {
        matric_no: matricNo,
        name: formData.get('name'),
        department: formData.get('department'),
        course: formData.get('course')
    };
    
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/students/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(studentData)
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || 'Failed to add student');
        }
        
        studentForm.reset();
        showSuccess('Student added successfully!');
        showLoading(false);
        // Refetch data from server
        await loadStudents();
    } catch (error) {
        console.error('Error adding student:', error);
        showError(error.message || 'Failed to add student');
        showLoading(false);
    }
}

async function handleEditStudent(e) {
    e.preventDefault();
    
    const formData = new FormData(editForm);
    const newMatricNo = formData.get('matric_no');
    
    // Check if matric_no already exists for another student
    const existingStudent = students.find(student => 
        student.matric_no === newMatricNo && student.id !== currentStudentId
    );
    
    if (existingStudent) {
        showError('A student with this Matric Number already exists!');
        return;
    }
    
    const studentData = {
        matric_no: newMatricNo,
        name: formData.get('name'),
        department: formData.get('department'),
        course: formData.get('course')
    };
    
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/students/${currentStudentId}/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(studentData)
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || 'Failed to update student');
        }
        
        closeEditModal();
        showSuccess('Student updated successfully!');
        showLoading(false);
        // Refetch data from server
        await loadStudents();
    } catch (error) {
        console.error('Error updating student:', error);
        showError(error.message || 'Failed to update student');
        showLoading(false);
    }
}

async function handleDeleteStudent() {
    try {
        showLoading(true);
        const response = await fetch(`${API_BASE_URL}/students/${currentStudentId}/`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete student');
        }
        
        closeDeleteModal();
        showSuccess('Student deleted successfully!');
        showLoading(false);
        // Refetch data from server
        await loadStudents();
    } catch (error) {
        console.error('Error deleting student:', error);
        showError('Failed to delete student');
        showLoading(false);
    }
}

// Display Functions
function displayStudents(studentsToShow) {
    if (studentsToShow.length === 0) {
        studentsTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <i class="fas fa-users"></i>
                    <p>No students found</p>
                </td>
            </tr>
        `;
        return;
    }
    
    studentsTableBody.innerHTML = studentsToShow.map(student => `
        <tr>
            <td>${student.id}</td>
            <td>${student.matric_no}</td>
            <td>${student.name}</td>
            <td>${student.department}</td>
            <td>${student.course}</td>
            <td>${formatDate(student.created_at)}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="openEditModal('${student.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-delete" onclick="openDeleteModal('${student.id}', '${student.name}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        </tr>
    `).join('');
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Modal Functions
function openEditModal(studentId) {
    const student = students.find(s => s.id === studentId);
    if (!student) return;
    
    currentStudentId = studentId;
    document.getElementById('editStudentId').value = student.id;
    document.getElementById('editMatricNo').value = student.matric_no;
    document.getElementById('editStudentName').value = student.name;
    document.getElementById('editDepartment').value = student.department;
    document.getElementById('editCourse').value = student.course;
    
    editModal.style.display = 'block';
}

function closeEditModal() {
    editModal.style.display = 'none';
    currentStudentId = null;
    editForm.reset();
}

function openDeleteModal(studentId, studentName) {
    currentStudentId = studentId;
    deleteStudentName.textContent = studentName;
    deleteModal.style.display = 'block';
}

function closeDeleteModal() {
    deleteModal.style.display = 'none';
    currentStudentId = null;
}

// Utility Functions
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredStudents = students.filter(student => 
        student.name.toLowerCase().includes(searchTerm) ||
        student.matric_no.toLowerCase().includes(searchTerm) ||
        student.department.toLowerCase().includes(searchTerm) ||
        student.course.toLowerCase().includes(searchTerm)
    );
    
    if (searchTerm && filteredStudents.length === 0) {
        // Show "no results" message for search
        studentsTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <i class="fas fa-search"></i>
                    <p>No students found matching "${searchTerm}"</p>
                    <button class="btn btn-secondary" onclick="clearSearch()">Clear Search</button>
                </td>
            </tr>
        `;
    } else {
        displayStudents(filteredStudents);
    }
}

function resetForm() {
    studentForm.reset();
}

function showLoading(show) {
    const body = document.body;
    const addSubmitBtn = document.querySelector('#studentForm .btn-primary[type="submit"]');
    const editSubmitBtn = document.querySelector('#editForm .btn-primary[type="submit"]');
    
    if (show) {
        body.classList.add('loading');
        if (addSubmitBtn) addSubmitBtn.textContent = 'Adding...';
        if (editSubmitBtn) editSubmitBtn.textContent = 'Updating...';
    } else {
        body.classList.remove('loading');
        if (addSubmitBtn) addSubmitBtn.textContent = 'Add Student';
        if (editSubmitBtn) editSubmitBtn.textContent = 'Update Student';
    }
}

function showSuccess(message) {
    showMessage(message, 'success');
}

function showError(message) {
    showMessage(message, 'error');
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `${type}-message`;
    messageDiv.textContent = message;
    
    // Insert after the form
    const form = document.querySelector('.add-student-form');
    form.parentNode.insertBefore(messageDiv, form.nextSibling);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape key to close modals
    if (e.key === 'Escape') {
        closeEditModal();
        closeDeleteModal();
    }
    
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// Export functions for global access
window.openEditModal = openEditModal;
window.openDeleteModal = openDeleteModal;
window.closeEditModal = closeEditModal;
window.closeDeleteModal = closeDeleteModal;
window.resetForm = resetForm;
window.refreshData = loadStudents;
window.clearSearch = function() {
    searchInput.value = '';
    loadStudents();
};
