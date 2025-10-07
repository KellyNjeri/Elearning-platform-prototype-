// JavaScript for the course detail page (course.html)

document.addEventListener('DOMContentLoaded', function() {
    loadCourseDetails();
});

function loadCourseDetails() {
    // Get course ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('id');
    
    if (!courseId) {
        displayError('Course not found');
        return;
    }
    
    const course = getCourseById(courseId);
    
    if (!course) {
        displayError('Course not found');
        return;
    }
    
    displayCourse(course);
}

function displayCourse(course) {
    const courseDetail = document.getElementById('courseDetail');
    
    const completionPercentage = course.completed ? 100 : 0;
    
    courseDetail.innerHTML = `
        <div class="course-header">
            <div class="course-icon" style="font-size: 4rem;">${course.icon}</div>
            <h2>${course.title}</h2>
            <div class="course-info">
                <div class="info-item">
                    <span>⏱️</span>
                    <span>Duration: ${course.duration}</span>
                </div>
                <div class="info-item">
                    <span>📚</span>
                    <span>${course.lessonsCount} Lessons</span>
                </div>
                <div class="info-item">
                    <span>${course.completed ? '✅' : '⭕'}</span>
                    <span>Status: ${course.completed ? 'Completed' : 'Not Started'}</span>
                </div>
            </div>
            <p class="course-description">${course.description}</p>
        </div>
        
        <div class="progress-section">
            <h3>Your Progress</h3>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${completionPercentage}%;">
                    ${completionPercentage}%
                </div>
            </div>
            <div class="action-buttons">
                ${!course.completed ? 
                    `<button class="btn btn-success" onclick="completeCourse(${course.id})">
                        ✓ Mark as Completed
                    </button>` :
                    `<button class="btn btn-disabled" disabled>
                        ✓ Course Completed
                    </button>
                    <button class="btn btn-primary" onclick="resetCourse(${course.id})">
                        Reset Progress
                    </button>`
                }
            </div>
        </div>
        
        <div class="lessons-section">
            <h3>Course Curriculum</h3>
            ${generateLessonsList(course.lessons)}
        </div>
    `;
}

function generateLessonsList(lessons) {
    return lessons.map((lesson, index) => `
        <div class="lesson-item">
            <h4>Lesson ${index + 1}: ${lesson.title}</h4>
            <p>${lesson.description}</p>
            <span style="color: #a0aec0; font-size: 0.9rem;">⏱️ ${lesson.duration}</span>
        </div>
    `).join('');
}

function completeCourse(courseId) {
    markCourseCompleted(courseId);
    
    // Show success animation
    showNotification('🎉 Congratulations! Course completed!');
    
    // Reload the course details
    setTimeout(() => {
        loadCourseDetails();
    }, 500);
}

function resetCourse(courseId) {
    if (confirm('Are you sure you want to reset your progress for this course?')) {
        resetCourseCompletion(courseId);
        
        showNotification('🔄 Course progress has been reset');
        
        // Reload the course details
        setTimeout(() => {
            loadCourseDetails();
        }, 500);
    }
}

function displayError(message) {
    const courseDetail = document.getElementById('courseDetail');
    courseDetail.innerHTML = `
        <div style="text-align: center; padding: 4rem 0;">
            <h2 style="color: #e53e3e; margin-bottom: 1rem;">⚠️ Error</h2>
            <p style="color: #718096; font-size: 1.1rem;">${message}</p>
            <a href="index.html" class="btn btn-primary" style="margin-top: 2rem;">
                Back to Courses
            </a>
        </div>
    `;
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);