// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const remember = document.getElementById('remember').checked;
            
            // Basic validation
            if (!username || !password) {
                alert('Please enter both username and password.');
                return;
            }
            
            // Simulate login process (in real implementation, this would be an API call)
            simulateLogin(username, password, remember);
        });
    }
    
    // Course Form Handler
    const courseForm = document.getElementById('courseForm');
    
    if (courseForm) {
        courseForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(courseForm);
            const courseData = {
                title: formData.get('courseTitle'),
                duration: formData.get('courseDuration'),
                category: formData.get('courseCategory'),
                fee: formData.get('courseFee'),
                description: formData.get('courseDescription'),
                modules: formData.get('courseModules'),
                image: formData.get('courseImage'),
                status: formData.get('courseStatus')
            };
            
            // Basic validation
            if (!courseData.title || !courseData.duration || !courseData.category || !courseData.fee || !courseData.description) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Simulate adding course
            addCourse(courseData);
        });
    }
    
    // Notice Form Handler
    const noticeForm = document.getElementById('noticeForm');
    
    if (noticeForm) {
        noticeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(noticeForm);
            const noticeData = {
                title: formData.get('noticeTitle'),
                category: formData.get('noticeCategory'),
                priority: formData.get('noticePriority'),
                date: formData.get('noticeDate'),
                expiryDate: formData.get('expiryDate'),
                description: formData.get('noticeDescription'),
                file: formData.get('noticeFile'),
                status: formData.get('noticeStatus'),
                sendEmail: formData.get('sendEmail'),
                displayOnHomepage: formData.get('displayOnHomepage')
            };
            
            // Basic validation
            if (!noticeData.title || !noticeData.category || !noticeData.date || !noticeData.description) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Simulate adding notice
            addNotice(noticeData);
        });
    }
    
    // Certificate Form Handler
    const certificateForm = document.getElementById('certificateForm');
    
    if (certificateForm) {
        certificateForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(certificateForm);
            const certificateData = {
                studentName: formData.get('studentName'),
                certificateId: formData.get('certificateId'),
                course: formData.get('course'),
                completionDate: formData.get('completionDate'),
                grade: formData.get('grade'),
                batchNumber: formData.get('batchNumber'),
                file: formData.get('certificateFile'),
                remarks: formData.get('remarks'),
                sendEmail: formData.get('sendEmail'),
                makeVerifiable: formData.get('makeVerifiable')
            };
            
            // Basic validation
            if (!certificateData.studentName || !certificateData.certificateId || !certificateData.course || !certificateData.completionDate || !certificateData.file) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Validate certificate ID format
            if (!validateCertificateId(certificateData.certificateId)) {
                alert('Invalid Certificate ID format. Please use format: ABVYYYYCODE###');
                return;
            }
            
            // Simulate uploading certificate
            uploadCertificate(certificateData);
        });
    }
    
    // File upload handlers
    setupFileUploads();
    
    // Search functionality
    setupSearch();
    
    // Filter functionality
    setupFilters();
    
    // Action button handlers
    setupActionButtons();
    
    // Set today's date as default for notice date
    setDefaultDates();
});

// Login Simulation
function simulateLogin(username, password, remember) {
    // Show loading state
    const submitBtn = document.querySelector('.btn-login');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Logging in...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Simulate successful login (in real implementation, this would validate against a database)
        if (username && password) {
            // Store session (in real implementation, this would use secure session management)
            if (remember) {
                localStorage.setItem('adminUser', username);
            } else {
                sessionStorage.setItem('adminUser', username);
            }
            
            alert('Login successful! Redirecting to dashboard...');
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid credentials. Please try again.');
        }
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Course Management
function addCourse(courseData) {
    // Show loading state
    const submitBtn = document.querySelector('#courseForm .btn-primary');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Adding Course...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Simulate adding course (in real implementation, this would be an API call)
        console.log('Adding course:', courseData);
        
        alert(`Course "${courseData.title}" has been added successfully!`);
        
        // Reset form
        document.getElementById('courseForm').reset();
        
        // Update course count in dashboard (if on dashboard)
        updateCourseCount();
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Notice Management
function addNotice(noticeData) {
    // Show loading state
    const submitBtn = document.querySelector('#noticeForm .btn-primary');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Publishing Notice...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Simulate adding notice (in real implementation, this would be an API call)
        console.log('Adding notice:', noticeData);
        
        const statusText = noticeData.status === 'published' ? 'published' : 'saved as draft';
        alert(`Notice "${noticeData.title}" has been ${statusText} successfully!`);
        
        // Reset form
        document.getElementById('noticeForm').reset();
        
        // Update notice count in dashboard (if on dashboard)
        updateNoticeCount();
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// Certificate Management
function uploadCertificate(certificateData) {
    // Show loading state
    const submitBtn = document.querySelector('#certificateForm .btn-primary');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Uploading Certificate...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Simulate uploading certificate (in real implementation, this would be an API call)
        console.log('Uploading certificate:', certificateData);
        
        alert(`Certificate for "${certificateData.studentName}" has been uploaded successfully!`);
        
        // Reset form
        document.getElementById('certificateForm').reset();
        
        // Update certificate count in dashboard (if on dashboard)
        updateCertificateCount();
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Validation Functions
function validateCertificateId(certificateId) {
    // Basic format validation: ABV followed by 4 digits, 2 letters, and 3 digits
    const pattern = /^ABV\d{4}[A-Z]{2}\d{3}$/;
    return pattern.test(certificateId.toUpperCase());
}

function validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

function validateMobileNumber(mobileNumber) {
    // Indian mobile number validation: 10 digits starting with 6-9
    const pattern = /^[6-9]\d{9}$/;
    return pattern.test(mobileNumber);
}

// File Upload Setup
function setupFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const file = e.target.files[0];
            const label = this.nextElementSibling;
            const uploadText = label.querySelector('.upload-text');
            const uploadHint = label.querySelector('.upload-hint');
            
            if (file) {
                const fileSize = (file.size / 1024 / 1024).toFixed(2);
                uploadText.textContent = `Selected: ${file.name} (${fileSize} MB)`;
                uploadHint.textContent = 'Click to change file';
                
                // Validate file size
                const maxSize = input.id === 'certificateFile' ? 10 : 5; // MB
                if (fileSize > maxSize) {
                    alert(`File size exceeds ${maxSize}MB limit. Please choose a smaller file.`);
                    this.value = '';
                    uploadText.textContent = 'Choose file or drag and drop';
                    uploadHint.textContent = `Supported formats: ${getSupportedFormats(input.id)} (Max size: ${maxSize}MB)`;
                }
            }
        });
    });
}

function getSupportedFormats(inputId) {
    const formats = {
        'courseImage': 'JPG, PNG, GIF',
        'noticeFile': 'PDF, DOC, DOCX, JPG, PNG',
        'certificateFile': 'PDF, JPG, PNG'
    };
    return formats[inputId] || 'PDF, JPG, PNG';
}

// Search Setup
function setupSearch() {
    const searchInput = document.getElementById('searchCertificates');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('.certificates-table tbody tr');
            
            rows.forEach(row => {
                const studentName = row.cells[1].textContent.toLowerCase();
                const certificateId = row.cells[0].textContent.toLowerCase();
                
                if (studentName.includes(searchTerm) || certificateId.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
}

// Filter Setup
function setupFilters() {
    const filterCourse = document.getElementById('filterCourse');
    const filterDate = document.getElementById('filterDate');
    
    if (filterCourse) {
        filterCourse.addEventListener('change', function() {
            filterCertificates('course', this.value);
        });
    }
    
    if (filterDate) {
        filterDate.addEventListener('change', function() {
            filterCertificates('date', this.value);
        });
    }
}

function filterCertificates(filterType, filterValue) {
    const rows = document.querySelectorAll('.certificates-table tbody tr');
    
    rows.forEach(row => {
        let showRow = true;
        
        if (filterType === 'course' && filterValue) {
            const course = row.cells[2].textContent;
            showRow = course === filterValue;
        }
        
        if (filterType === 'date' && filterValue) {
            const dateText = row.cells[3].textContent;
            const date = new Date(dateText);
            const today = new Date();
            
            switch(filterValue) {
                case 'today':
                    showRow = date.toDateString() === today.toDateString();
                    break;
                case 'week':
                    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
                    showRow = date >= weekAgo;
                    break;
                case 'month':
                    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
                    showRow = date >= monthAgo;
                    break;
                case 'year':
                    const yearAgo = new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000);
                    showRow = date >= yearAgo;
                    break;
            }
        }
        
        row.style.display = showRow ? '' : 'none';
    });
}

// Action Button Setup
function setupActionButtons() {
    // Edit buttons
    document.querySelectorAll('.btn-action.edit').forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            alert(`Edit functionality for ${id} would be implemented here.`);
        });
    });
    
    // Delete buttons
    document.querySelectorAll('.btn-action.delete').forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            
            if (confirm(`Are you sure you want to delete ${id}?`)) {
                row.remove();
                alert(`${id} has been deleted successfully.`);
            }
        });
    });
    
    // View buttons
    document.querySelectorAll('.btn-action.view').forEach(btn => {
        btn.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            alert(`View functionality for ${id} would be implemented here.`);
        });
    });
}

// Set Default Dates
function setDefaultDates() {
    const noticeDate = document.getElementById('noticeDate');
    const completionDate = document.getElementById('completionDate');
    
    if (noticeDate) {
        const today = new Date().toISOString().split('T')[0];
        noticeDate.value = today;
    }
    
    if (completionDate) {
        const today = new Date().toISOString().split('T')[0];
        completionDate.value = today;
    }
}

// Update Dashboard Counts (Simulation)
function updateCourseCount() {
    const courseCount = document.querySelector('.courses-icon').closest('.stat-card').querySelector('.stat-number');
    if (courseCount) {
        const currentCount = parseInt(courseCount.textContent);
        courseCount.textContent = currentCount + 1;
    }
}

function updateNoticeCount() {
    const noticeCount = document.querySelector('.notices-icon').closest('.stat-card').querySelector('.stat-number');
    if (noticeCount) {
        const currentCount = parseInt(noticeCount.textContent);
        noticeCount.textContent = currentCount + 1;
    }
}

function updateCertificateCount() {
    const certificateCount = document.querySelector('.certificates-icon').closest('.stat-card').querySelector('.stat-number');
    if (certificateCount) {
        const currentCount = parseInt(certificateCount.textContent);
        certificateCount.textContent = currentCount + 1;
    }
}

// Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// Password Toggle
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.password-toggle');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '👁️‍🗨️';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

// Check for existing session
function checkSession() {
    const adminUser = localStorage.getItem('adminUser') || sessionStorage.getItem('adminUser');
    
    // If not on login page and no session exists, redirect to login
    if (!window.location.pathname.includes('login.html') && !adminUser) {
        alert('Please login to access the admin panel.');
        window.location.href = 'login.html';
    }
    
    // Update user name in header if exists
    if (adminUser) {
        const userNameElement = document.querySelector('.user-name');
        if (userNameElement) {
            userNameElement.textContent = adminUser;
        }
    }
}

// Initialize session check
checkSession();

// Console message for developers
console.log('ABVSTVS Admin Panel loaded successfully!');
console.log('This is a demo admin panel for educational purposes.');
