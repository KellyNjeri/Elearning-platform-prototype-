// Main JavaScript for the home page (index.html)

document.addEventListener('DOMContentLoaded', function() {
    loadCourses();
});

function loadCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    const courses = getCourses();
    
    // Clear existing content
    coursesGrid.innerHTML = '';
    
    // Create course cards
    courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

function createCourseCard(course) {
    const card = document.createElement('a');
    card.href = `course.html?id=${course.id}`;
    card.className = 'course-card';
    
    const statusClass = course.completed ? 'status-completed' : 'status-not-started';
    const statusText = course.completed ? '✓ Completed' : 'Not Started';
    
    card.innerHTML = `
        <div class="course-icon">${course.icon}</div>
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="course-meta">
            <span class="course-duration">⏱️ ${course.duration}</span>
            <span class="course-lessons">📚 ${course.lessonsCount} lessons</span>
        </div>
        <span class="course-status ${statusClass}">${statusText}</span>
    `;
    
    return card;
}

// Optional: Add search or filter functionality
function filterCourses(searchTerm) {
    const courses = getCourses();
    const filtered = courses.filter(course => 
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';
    
    filtered.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}