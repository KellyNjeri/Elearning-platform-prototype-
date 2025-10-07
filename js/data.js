// Course data structure
const coursesData = [
    {
        id: 1,
        title: "Web Development Fundamentals",
        icon: "💻",
        description: "Learn the basics of web development including HTML, CSS, and JavaScript. Build your first responsive website from scratch.",
        duration: "6 weeks",
        lessonsCount: 12,
        completed: false,
        lessons: [
            { id: 1, title: "Introduction to HTML", duration: "45 min", description: "Learn HTML structure and basic tags" },
            { id: 2, title: "CSS Basics", duration: "60 min", description: "Style your web pages with CSS" },
            { id: 3, title: "CSS Flexbox", duration: "50 min", description: "Master flexible layouts" },
            { id: 4, title: "CSS Grid", duration: "55 min", description: "Create complex layouts with Grid" },
            { id: 5, title: "Responsive Design", duration: "70 min", description: "Make your sites work on all devices" },
            { id: 6, title: "JavaScript Basics", duration: "80 min", description: "Introduction to programming with JavaScript" },
            { id: 7, title: "DOM Manipulation", duration: "65 min", description: "Interact with web pages dynamically" },
            { id: 8, title: "Events & Listeners", duration: "55 min", description: "Handle user interactions" },
            { id: 9, title: "Forms & Validation", duration: "60 min", description: "Create interactive forms" },
            { id: 10, title: "Local Storage", duration: "45 min", description: "Store data in the browser" },
            { id: 11, title: "API Integration", duration: "75 min", description: "Connect to external services" },
            { id: 12, title: "Final Project", duration: "120 min", description: "Build a complete web application" }
        ]
    },
    {
        id: 2,
        title: "Python for Data Science",
        icon: "🐍",
        description: "Master Python programming and dive into data analysis with pandas, NumPy, and visualization libraries.",
        duration: "8 weeks",
        lessonsCount: 10,
        completed: false,
        lessons: [
            { id: 1, title: "Python Basics", duration: "60 min", description: "Variables, data types, and operators" },
            { id: 2, title: "Control Flow", duration: "55 min", description: "Loops and conditional statements" },
            { id: 3, title: "Functions & Modules", duration: "65 min", description: "Write reusable code" },
            { id: 4, title: "Data Structures", duration: "70 min", description: "Lists, tuples, dictionaries, and sets" },
            { id: 5, title: "NumPy Essentials", duration: "80 min", description: "Numerical computing with arrays" },
            { id: 6, title: "Pandas Introduction", duration: "75 min", description: "Data manipulation and analysis" },
            { id: 7, title: "Data Cleaning", duration: "85 min", description: "Handle missing and messy data" },
            { id: 8, title: "Data Visualization", duration: "90 min", description: "Create charts with Matplotlib & Seaborn" },
            { id: 9, title: "Statistical Analysis", duration: "95 min", description: "Descriptive and inferential statistics" },
            { id: 10, title: "Data Science Project", duration: "150 min", description: "Complete end-to-end analysis" }
        ]
    },
    {
        id: 3,
        title: "Digital Marketing Mastery",
        icon: "📱",
        description: "Learn effective digital marketing strategies including SEO, social media marketing, and content creation.",
        duration: "5 weeks",
        lessonsCount: 8,
        completed: false,
        lessons: [
            { id: 1, title: "Marketing Fundamentals", duration: "50 min", description: "Core concepts and strategies" },
            { id: 2, title: "SEO Basics", duration: "70 min", description: "Search engine optimization techniques" },
            { id: 3, title: "Content Marketing", duration: "65 min", description: "Create engaging content" },
            { id: 4, title: "Social Media Strategy", duration: "60 min", description: "Build your social presence" },
            { id: 5, title: "Email Marketing", duration: "55 min", description: "Effective email campaigns" },
            { id: 6, title: "PPC Advertising", duration: "75 min", description: "Paid advertising strategies" },
            { id: 7, title: "Analytics & Metrics", duration: "80 min", description: "Measure your success" },
            { id: 8, title: "Campaign Planning", duration: "90 min", description: "Create a complete marketing plan" }
        ]
    }
];

// Function to get all courses
function getCourses() {
    // Load completion status from storage
    const storedProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};
    
    return coursesData.map(course => {
        if (storedProgress[course.id] !== undefined) {
            course.completed = storedProgress[course.id];
        }
        return course;
    });
}

// Function to get a single course by ID
function getCourseById(id) {
    const courses = getCourses();
    return courses.find(course => course.id === parseInt(id));
}

// Function to mark course as completed
function markCourseCompleted(courseId) {
    const storedProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};
    storedProgress[courseId] = true;
    localStorage.setItem('courseProgress', JSON.stringify(storedProgress));
    
    // Update the course in memory
    const course = coursesData.find(c => c.id === courseId);
    if (course) {
        course.completed = true;
    }
}

// Function to reset course completion
function resetCourseCompletion(courseId) {
    const storedProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};
    storedProgress[courseId] = false;
    localStorage.setItem('courseProgress', JSON.stringify(storedProgress));
    
    // Update the course in memory
    const course = coursesData.find(c => c.id === courseId);
    if (course) {
        course.completed = false;
    }
}