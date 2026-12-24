// All the portfolio's content lives here. Edit this file to update the site.
export const profile = {
  name: 'Sivasanjay S',
  initials: 'SS',
  photo: '/IMG_4438.JPG', // put a picture in /public and write its path here, e.g. '/photo.jpg'
  location: 'Chennai, India',
  title: 'Software',
  roles: ['FullStack Developer', 'Engineer', 'Problem Solver'],
  email: 'sanjaysanjith2004@gmail.com',
  about: [
    'Hi I’am a 2026 Computer Science and Engineering graduate with skills in C++, Java, Python, JavaScript, and MERN stack development, along with a strong foundation in Data Structures and Algorithms.',
    'Full Stack Developer Intern at Zuntra Digital Private Limited, with hands-on experience building web applications. Passionate about problem-solving, learning new technologies, and developing real-world software solutions.',
  ],
  contact: 'I’m open to Software/Full Stack Developer roles. Have an opportunity or a project in mind? Drop me a line.',
}

export const social = [
  { name: 'GitHub', icon: 'github', url: 'https://github.com/Sivasanjay24' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/sivasanjay-s/' },
  { name: 'LeetCode', icon: 'leetcode', url: 'https://leetcode.com/u/sanjaysanjith2004' },
]

// screen: which drawing the laptop shows (see components/Screens.jsx)
export const projects = [
  {
    name: 'Community Calendar',
    title: 'Local events, approved before they go live',
    description: 'A community platform where residents submit events and an admin approves them before they’re published. It has a FullCalendar month view with event search and category filtering, a validated REST API storing events in MongoDB through Mongoose, and admin actions secured with JWT, protected routes and rate-limited login.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    link: { label: 'View GitHub', url: 'https://github.com/Sivasanjay24/Community_Calendar_Frontend' },
    screen: 'calendar',
    demo: 'https://community-calendar-nine.vercel.app',
  },
  {
    name: 'Zuntra Digital · Internship',
    title: 'Artwork-sharing application',
    description: 'A client-server app that keeps the React UI, Express routes, data models and cloud configuration separate. Images upload through Multer to Cloudinary, with URLs and artwork metadata stored in MongoDB. REST endpoints create and retrieve artworks with schema-level validation and error handling, search covers titles, descriptions and exhibitions, and JWT limits uploads to signed-in users.',
    stack: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'JWT'],
    link: { label: 'Get in touch', url: '#contact' },
    screen: 'gallery',
  },
  {
    name: 'Sign language web app',
    title: 'A sign language app powered by machine learning',
    description: 'An ML-powered sign language web app, deployed with WebRTC.',
    stack: ['Machine learning', 'WebRTC'],
    link: { label: 'View GitHub', url: 'https://github.com/Sivasanjay24/ISL' },
    screen: 'hand',
    demo: 'https://indiansignlanguageprj.streamlit.app/',
  },
]
export const screensNote = 'Screens are illustrations, not screenshots.'

export const skillGroups = [
  { name: 'Frontend', items: [
    { name: 'React.js', icon: 'react', color: '#61DAFB' },
    { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E' },
    { name: 'HTML5', icon: 'html5', color: '#E34F26' },
    { name: 'CSS3', icon: 'css', color: '#9B6BDF' },
  ] },
  { name: 'Backend & APIs', items: [
    { name: 'Node.js', icon: 'nodedotjs', color: '#5FA04E' },
    { name: 'Express.js', icon: 'express', color: 'var(--text)' },
    { name: 'REST APIs', icon: 'api', color: '#22C3D6' },
    { name: 'JWT', icon: 'jsonwebtokens', color: '#E0529C' },
  ] },
  { name: 'Databases', items: [
    { name: 'MongoDB', icon: 'mongodb', color: '#47A248' },
    { name: 'MySQL', icon: 'mysql', color: '#5D97C9' },
  ] },
  { name: 'Tools & platforms', items: [
    { name: 'Git', icon: 'git', color: '#F05032' },
    { name: 'GitHub', icon: 'github', color: 'var(--text)' },
    { name: 'Postman', icon: 'postman', color: '#FF6C37' },
    { name: 'Cloudinary', icon: 'cloudinary', color: '#5B7CFA' },
    { name: 'Linux', icon: 'linux', color: '#E0A800' },
    { name: 'Vercel', icon: 'vercel', color: 'var(--text)' },
    { name: 'Render', icon: 'render', color: '#8A7BFF' },
  ] },
  { name: 'Core CS', items: [
    { name: 'C++', icon: 'cplusplus', color: '#3B8FD0' },
    { name: 'DSA', icon: 'dsa', color: '#FF9F43' },
    { name: 'OOP', icon: 'oop', color: '#A78BFA' },
    { name: 'DBMS', icon: 'dbms', color: '#22B8C7' },
  ] },
]

export const experience = [
  { period: 'Jun 2025 – Aug 2025', title: 'Full Stack Developer Intern', detail: 'Zuntra Digital · Chennai' },
]
export const education = [
  { period: '2022 – 2026', title: 'St. Joseph’s Institute of Technology, Chennai', detail: 'B.E. Computer Science · CGPA 8.34' },
  { period: '2021 – 2022', title: 'MMA Higher Secondary School, Thanjavur', detail: 'Class XII, State Board · 89.5%' },
]
export const certifications = [
  { name: 'Introduction to MongoDB — MongoDB' },
  { name: 'Networking Basics — Cisco', url: 'https://www.credly.com/badges/66b727c8-32ba-4b5f-a211-d41555b04749' },
  { name: 'Introduction to Cybersecurity — Cisco', url: 'https://www.credly.com/badges/e33a688d-f182-43f8-bb12-5f5476b1ec04' },
  { name: 'Python Essentials 2 — Cisco', url: 'https://www.credly.com/badges/06ace83e-2b7b-4206-9336-7fb86bd68a73' },
]
