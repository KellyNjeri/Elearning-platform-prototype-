# 🎓 LearnHub - Mini E-Learning Platform

A lightweight, interactive e-learning platform prototype built with HTML, CSS, and vanilla JavaScript. This project demonstrates fundamental web development concepts including responsive design, local storage, and dynamic content rendering.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Technical Details](#technical-details)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [Future Enhancements](#future-enhancements)
- [License](#license)

## ✨ Features

### Core Functionality
- **Course Catalog**: Browse 3 pre-loaded courses with detailed information
- **Course Details**: View comprehensive course curriculum with lesson breakdowns
- **Progress Tracking**: Mark courses as completed and track your learning journey
- **Persistent Storage**: Progress saved automatically using localStorage
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### User Experience
- **Smooth Animations**: Hover effects and transitions for enhanced interactivity
- **Visual Feedback**: Toast notifications for user actions
- **Clean UI**: Modern, professional design with gradient accents
- **Intuitive Navigation**: Easy movement between pages

## 📁 Project Structure

```
elearning-prototype/
│
├── index.html              # Home page displaying course listings
├── course.html             # Individual course detail page
├── README.md               # Project documentation
│
├── css/
│   └── styles.css          # All styling including responsive design
│
├── js/
│   ├── data.js             # Course data and storage management
│   ├── main.js             # Home page logic and rendering
│   └── course.js           # Course detail page logic
│
└── assets/                 # (Optional) For future images/icons
    ├── images/
    └── icons/
```

## 🚀 Installation

### Option 1: Direct Download

1. **Download all files** and maintain the folder structure shown above
2. **Open `index.html`** in your web browser
3. **Start learning!** No server or build process required

### Option 2: Clone Repository

```bash
# If hosted on GitHub
git clone https://github.com/yourusername/learnhub.git
cd learnhub
```

Then open `index.html` in your browser.

### Option 3: Local Server (Optional)

For a more realistic development experience:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## 📖 Usage

### Viewing Courses

1. Open `index.html` in your browser
2. Browse the available courses on the home page
3. Click any course card to view detailed information

### Tracking Progress

1. Navigate to a course detail page
2. Click **"Mark as Completed"** button to complete a course
3. The progress bar will update to 100%
4. Course card on home page will show "✓ Completed" status

### Resetting Progress

1. On a completed course page, click **"Reset Progress"**
2. Confirm the action in the popup dialog
3. Course status will reset to "Not Started"

### Navigation

- Click **"← Back to Courses"** in the header to return to home page
- Click **"🎓 LearnHub"** logo to return to home page
- Use browser back button for standard navigation

## 🔧 Technical Details

### Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: No frameworks or dependencies
- **localStorage API**: Client-side data persistence

### Key JavaScript Functions

#### data.js
```javascript
getCourses()              // Retrieves all courses with saved progress
getCourseById(id)         // Gets specific course by ID
markCourseCompleted(id)   // Marks course as completed
resetCourseCompletion(id) // Resets course progress
```

#### main.js
```javascript
loadCourses()            // Renders course cards on home page
createCourseCard(course) // Generates individual course card HTML
filterCourses(term)      // Optional search functionality
```

#### course.js
```javascript
loadCourseDetails()      // Loads and displays course information
displayCourse(course)    // Renders course detail view
completeCourse(id)       // Handles course completion
resetCourse(id)          // Handles progress reset
showNotification(msg)    // Displays toast notifications
```

### Data Structure

Each course contains:
```javascript
{
    id: Number,              // Unique identifier
    title: String,           // Course name
    icon: String,            // Emoji icon
    description: String,     // Course overview
    duration: String,        // Total course duration
    lessonsCount: Number,    // Number of lessons
    completed: Boolean,      // Completion status
    lessons: [               // Array of lesson objects
        {
            id: Number,
            title: String,
            duration: String,
            description: String
        }
    ]
}
```

### Storage Schema

localStorage key: `courseProgress`

```javascript
{
    "1": true,   // Course ID 1 is completed
    "2": false,  // Course ID 2 is not completed
    "3": false   // Course ID 3 is not completed
}
```

## 🎨 Customization

### Adding New Courses

Edit `js/data.js` and add to the `coursesData` array:

```javascript
{
    id: 4,
    title: "Your Course Title",
    icon: "🚀",
    description: "Course description here",
    duration: "4 weeks",
    lessonsCount: 8,
    completed: false,
    lessons: [
        { id: 1, title: "Lesson 1", duration: "30 min", description: "..." },
        // Add more lessons...
    ]
}
```

### Changing Colors

Edit `css/styles.css`:

```css
/* Primary gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Change to your colors */
background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
```

### Modifying Layout

The courses grid uses CSS Grid:

```css
.courses-grid {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
}
```

Adjust `minmax(300px, 1fr)` to change card width.

## 🌐 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

### Required Browser Features
- localStorage API
- CSS Grid
- CSS Flexbox
- ES6 JavaScript (arrow functions, template literals, etc.)

## 🔮 Future Enhancements

### Potential Features
- [ ] User authentication system
- [ ] Video lesson integration
- [ ] Quiz and assessment functionality
- [ ] Certificate generation
- [ ] Progress tracking per lesson
- [ ] Course search and filtering
- [ ] User profile and dashboard
- [ ] Course ratings and reviews
- [ ] Discussion forums
- [ ] Backend integration (Node.js/Express)
- [ ] Database storage (MongoDB/PostgreSQL)
- [ ] Payment integration for premium courses
- [ ] Email notifications
- [ ] Social sharing capabilities
- [ ] Dark mode toggle

### Backend Integration Ideas

```javascript
// Example API structure
GET    /api/courses          // Get all courses
GET    /api/courses/:id      // Get specific course
POST   /api/courses          // Create new course (admin)
PUT    /api/courses/:id      // Update course (admin)
DELETE /api/courses/:id      // Delete course (admin)

GET    /api/users/:id/progress     // Get user progress
POST   /api/users/:id/complete/:courseId  // Mark complete
```

## 🐛 Troubleshooting

### Progress Not Saving
- **Issue**: localStorage might be disabled
- **Solution**: Check browser settings and enable localStorage

### Course Not Loading
- **Issue**: Incorrect URL parameter
- **Solution**: Ensure course ID exists in data.js

### Styling Issues
- **Issue**: CSS file not loading
- **Solution**: Verify file paths are correct relative to HTML files

### JavaScript Errors
- **Issue**: Scripts loading in wrong order
- **Solution**: Ensure data.js loads before main.js and course.js

## 📝 Code Quality

### Best Practices Implemented
- ✅ Semantic HTML5 elements
- ✅ Mobile-first responsive design
- ✅ Accessible markup (ARIA where needed)
- ✅ Modular JavaScript functions
- ✅ Consistent naming conventions
- ✅ Code comments for clarity
- ✅ Error handling and validation
- ✅ DRY (Don't Repeat Yourself) principles

## 🤝 Contributing

This is a learning project, but contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

- Kelly Njeri - Initial work

## 🙏 Acknowledgments

- Inspired by modern e-learning platforms like Udemy, Coursera, and edX
- Built as part of Week 1 VibeCoding session assignment
- Icons provided by Unicode emoji standard

## 📧 Contact

For questions or feedback:
- GitHub: https://github.com/KellyNjeri
- LinkedIn: https://www.linkedin.com/in/kelly-njeri-dsa/

---

**Happy Learning! 🚀**

Made with ❤️ and ☕ by Kelly Njeri