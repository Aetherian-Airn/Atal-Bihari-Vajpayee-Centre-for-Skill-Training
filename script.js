// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = hamburger.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translateY(8px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-8px)';
                } else {
                    span.style.transform = '';
                    span.style.opacity = '';
                }
            });
        });
    }
    
    // Dynamic Ticker Text Control
    const tickerContent = document.querySelector('.ticker-content span');
    const tickerMessages = [
        '📢 Admissions Open for 2024-25 | Limited Seats Available | Apply Now for Various Vocational Courses | Scholarships Available | Last Date: 31st March 2024 📢',
        '🎓 New Courses Added: Digital Marketing & E-commerce | Healthcare Assistant | Retail Management | Register Today! 🎓',
        '💼 Placement Drive on 5th March 2024 | Leading IT Companies Visiting | Prepare Your Resume | Don\'t Miss This Opportunity! 💼',
        '🏆 Excellence Awards 2024 | Nominations Open | Outstanding Students Will Be Honored | Last Date: 15th March 2024 🏆',
        '📚 Library Extended Hours | Now Open Until 7:00 PM | More Study Resources Available | Visit Us Today! 📚'
    ];
    
    let currentMessageIndex = 0;
    
    function updateTickerMessage() {
        if (tickerContent) {
            tickerContent.textContent = tickerMessages[currentMessageIndex];
            currentMessageIndex = (currentMessageIndex + 1) % tickerMessages.length;
        }
    }
    
    // Update ticker message every 30 seconds
    setInterval(updateTickerMessage, 30000);
    
    // Certificate Verification Form
    const certificateForm = document.getElementById('certificateForm');
    const verificationResult = document.getElementById('verificationResult');
    const resultContent = document.getElementById('resultContent');
    
    if (certificateForm) {
        certificateForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(certificateForm);
            const certificateId = formData.get('certificateId').trim();
            const studentName = formData.get('studentName').trim();
            const courseName = formData.get('courseName');
            const completionYear = formData.get('completionYear');
            const mobileNumber = formData.get('mobileNumber').trim();
            
            // Basic validation
            if (!certificateId || !studentName || !courseName || !completionYear) {
                showVerificationResult('error', 'Please fill in all required fields.');
                return;
            }
            
            // Validate certificate ID format
            if (!validateCertificateId(certificateId)) {
                showVerificationResult('error', 'Invalid Certificate ID format. Please check and try again.');
                return;
            }
            
            // Validate mobile number if provided
            if (mobileNumber && !validateMobileNumber(mobileNumber)) {
                showVerificationResult('error', 'Invalid mobile number format. Please enter a 10-digit number.');
                return;
            }
            
            // Simulate verification process
            showVerificationResult('loading', 'Verifying certificate... Please wait.');
            
            setTimeout(() => {
                // Simulate verification result (in real implementation, this would be an API call)
                const isValid = simulateCertificateVerification(certificateId, studentName, courseName, completionYear);
                
                if (isValid) {
                    showVerificationResult('success', generateSuccessMessage(certificateId, studentName, courseName, completionYear));
                } else {
                    showVerificationResult('error', 'Certificate verification failed. Please check the details and try again, or contact the verification department.');
                }
            }, 2000);
        });
    }
    
    function validateCertificateId(certificateId) {
        // Basic format validation: ABV followed by 4 digits, 2 letters, and 3 digits
        const pattern = /^ABV\d{4}[A-Z]{2}\d{3}$/;
        return pattern.test(certificateId.toUpperCase());
    }
    
    function validateMobileNumber(mobileNumber) {
        // Indian mobile number validation: 10 digits starting with 6-9
        const pattern = /^[6-9]\d{9}$/;
        return pattern.test(mobileNumber);
    }
    
    function simulateCertificateVerification(certificateId, studentName, courseName, completionYear) {
        // Simulate verification logic (in real implementation, this would check against a database)
        // For demo purposes, we'll consider certificates with certain patterns as valid
        const validPrefixes = ['ABV2024', 'ABV2023', 'ABV2022'];
        const prefix = certificateId.substring(0, 7);
        
        return validPrefixes.includes(prefix) && 
               studentName.length >= 3 && 
               courseName !== '' && 
               completionYear >= 2020 && completionYear <= 2024;
    }
    
    function showVerificationResult(type, message) {
        if (!verificationResult || !resultContent) return;
        
        verificationResult.style.display = 'block';
        
        let html = '';
        let icon = '';
        let title = '';
        let className = '';
        
        switch(type) {
            case 'success':
                icon = '✅';
                title = 'Certificate Verified Successfully';
                className = 'success';
                break;
            case 'error':
                icon = '❌';
                title = 'Verification Failed';
                className = 'error';
                break;
            case 'loading':
                icon = '⏳';
                title = 'Processing';
                className = 'loading';
                break;
        }
        
        html = `
            <div class="result-${className}">
                <div class="result-icon">${icon}</div>
                <h3>${title}</h3>
                <div class="result-message">${message}</div>
            </div>
        `;
        
        resultContent.innerHTML = html;
        
        // Scroll to result
        verificationResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    function generateSuccessMessage(certificateId, studentName, courseName, completionYear) {
        return `
            <div class="certificate-details">
                <p><strong>Certificate ID:</strong> ${certificateId}</p>
                <p><strong>Student Name:</strong> ${studentName}</p>
                <p><strong>Course:</strong> ${courseName}</p>
                <p><strong>Year of Completion:</strong> ${completionYear}</p>
                <p><strong>Issue Date:</strong> 15th ${getMonthName(completionYear)} ${completionYear}</p>
                <p><strong>Status:</strong> <span class="status-valid">✓ Valid Certificate</span></p>
            </div>
            <div class="verification-note">
                <p><strong>Note:</strong> This certificate has been verified and is authentic. You can download the verification report for your records.</p>
                <button class="btn btn-primary" onclick="downloadVerificationReport('${certificateId}')">Download Verification Report</button>
            </div>
        `;
    }
    
    function getMonthName(year) {
        // Simulate random month for demo
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];
        return months[Math.floor(Math.random() * 12)];
    }
    
    // Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const firstName = formData.get('firstName').trim();
            const lastName = formData.get('lastName').trim();
            const email = formData.get('email').trim();
            const phone = formData.get('phone').trim();
            const subject = formData.get('subject');
            const message = formData.get('message').trim();
            const consent = formData.get('consent');
            
            // Basic validation
            if (!firstName || !lastName || !email || !phone || !subject || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            if (!validateMobileNumber(phone)) {
                alert('Please enter a valid 10-digit mobile number.');
                return;
            }
            
            if (!conssent) {
                alert('Please agree to be contacted regarding your inquiry.');
                return;
            }
            
            // Simulate form submission
            alert('Thank you for contacting us! We will get back to you within 24 hours.');
            contactForm.reset();
        });
    }
    
    function validateEmail(email) {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(email);
    }
    
    // FAQ Toggle Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', function() {
                // Close other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current FAQ item
                item.classList.toggle('active');
            });
        }
    });
    
    // Notice Filter Functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    const noticeItems = document.querySelectorAll('.notice-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            noticeItems.forEach(item => {
                if (filter === 'all') {
                    item.style.display = 'flex';
                } else {
                    const category = item.getAttribute('data-category');
                    item.style.display = category === filter ? 'flex' : 'none';
                }
            });
        });
    });
    
    // Smooth Scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.backgroundColor = '#002856';
                navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
            } else {
                navbar.style.backgroundColor = '#003d7a';
                navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }
        }
    });
    
    // Add animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe course cards and other animated elements
    const animatedElements = document.querySelectorAll('.course-card, .notice-item, .quick-contact-card, .link-card');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// Download Verification Report Function
function downloadVerificationReport(certificateId) {
    // In a real implementation, this would generate and download a PDF
    // For demo purposes, we'll show an alert
    alert(`Verification report for Certificate ID: ${certificateId}\n\nIn a real implementation, this would download a PDF report containing all verification details.`);
}

// Utility function to format date
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}

// Utility function to check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add loading state to buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn') && e.target.type === 'submit') {
        const originalText = e.target.textContent;
        e.target.textContent = 'Processing...';
        e.target.disabled = true;
        
        // Reset button after 3 seconds (for demo purposes)
        setTimeout(() => {
            e.target.textContent = originalText;
            e.target.disabled = false;
        }, 3000);
    }
});

// Console message for developers
console.log('ABVSTVS Website loaded successfully!');
console.log('This website was built with HTML, CSS, and JavaScript for educational purposes.');
