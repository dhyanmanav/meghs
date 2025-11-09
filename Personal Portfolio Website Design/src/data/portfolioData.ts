import { Project, Certificate, Education, Skill } from '../types/portfolio';

export const profile = {
  name: 'Meghana HJ',
  handle: '@meghanahj',
  bio: 'Computer Science Student | Full Stack Developer | ML & Cybersecurity Enthusiast',
  location: 'Bengaluru, Karnataka',
  email: 'meghanahj2411@gmail.com',
  phone: '+91 9591119795',
  github: 'https://github.com/meghanahj',
  linkedin: 'https://www.linkedin.com/in/Megha HJ',
  portfolio: 'https://meghanahj.github.io/',
  objective: 'To take advantage of my skills in system programming, software development and web technologies to build efficient and scalable solutions. Interested in exploring and innovating in machine learning and cybersecurity, applying them to solve practical challenges.',
};

export const stats = {
  projects: 6,
  clients: 12,
  awards: 5,
};

export const education: Education[] = [
  {
    institution: 'Global Academy of Technology',
    degree: 'Bachelor of Science in Computer Science',
    grade: 'CGPA: 9.0',
    duration: 'Sep 2023 - Jun 2027',
    location: 'Bengaluru, Karnataka',
  },
  {
    institution: 'Oxford Independent PU College',
    degree: 'PCMB',
    grade: 'Percentage: 82%',
    duration: 'Jun 2021 - May 2023',
    location: 'Bengaluru, Karnataka',
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Book Tracker App',
    description: 'Java-based book checklist and reading tracker with PDF integration',
    detailedDescription: 'Developed a comprehensive Java-based book checklist and reading tracker application, allowing users to add books, upload PDFs, and mark them as completed. Implemented PDF integration using Apache PDFBox to extract total pages and track reading progress dynamically. Built an interactive JavaFX interface for managing books, filtering by status (In Progress/Completed), and updating progress. Integrated SQLite database for persistent storage of book details, progress, and user reading history.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
    tools: ['Java', 'JavaFX', 'PDFBox', 'SQLite'],
    role: 'Full Stack Developer',
    date: 'Sep 2025',
    category: 'development',
  },
  {
    id: '2',
    title: 'CodeSync',
    description: 'Real-time collaborative code editor with live syncing',
    detailedDescription: 'Built a real-time collaborative code editor with live syncing and multi-user support using WebSockets. Enabled compilation and execution of Python, Java, and C code securely via isolated Ubuntu containers. Integrated custom terminal UI, syntax highlighting, and cross-platform browser support for seamless experience. Showcased full-stack, system-level, and collaborative programming skills with a modern developer workflow.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    tools: ['Python', 'JavaScript', 'C', 'Docker', 'WebSockets'],
    role: 'Full Stack Developer',
    date: 'Aug 2025',
    category: 'featured',
  },
  {
    id: '3',
    title: 'Custom Shell Development',
    description: 'Advanced Linux shell with voice commands',
    detailedDescription: 'Designed and implemented a custom Linux shell with command aliases, interactive prompts, and workflow optimizing shortcuts. Integrated a voice-command system using speech recognition and web speech API to enable hands-free file creation and navigation. Advanced Linux shell terminal with integrated voice commands.',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&q=80',
    tools: ['Python', 'System Programming', 'Speech API', 'Linux'],
    role: 'System Developer',
    date: 'Jul 2025',
    category: 'featured',
  },
  {
    id: '4',
    title: 'TeachmateAI Faculty Dashboard',
    description: 'Full-stack academic assistant dashboard',
    detailedDescription: 'Designed a full-stack academic assistant dashboard with syllabus tracking, AI-based suggestions, and faculty tools. Built a responsive login system with role-based access (Admin/Faculty), localStorage auth, and loading states. Implemented subject progress tracking, modular UI components, and syllabus-linked AI content generation. Integrated notifications, collaboration tools, and resource libraries for a complete faculty productivity suite.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    tools: ['React.js', 'JavaScript', 'CSS', 'AI Integration'],
    role: 'Frontend Developer',
    date: 'Jan 2025',
    category: 'development',
    link: 'https://github.com/meghanahj',
  },
  {
    id: '5',
    title: 'Personal Portfolio Website',
    description: 'Responsive portfolio with modern UI/UX design',
    detailedDescription: 'Developed a responsive personal portfolio website to showcase projects, skills, and achievements with a modern UI/UX design. Implemented smooth animations, interactive elements, and optimized performance for all devices.',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
    tools: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    role: 'Web Developer',
    date: 'Dec 2024',
    category: 'development',
    link: 'https://meghanahj.github.io/',
  },
  {
    id: '6',
    title: 'Data Structures & Algorithms',
    description: 'Implementation of core DSA concepts',
    detailedDescription: 'Comprehensive implementation and study of various data structures and algorithms including trees, graphs, sorting algorithms, and dynamic programming. Built efficient solutions with focus on time and space complexity optimization.',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80',
    tools: ['C', 'Java', 'Python', 'Algorithm Analysis'],
    role: 'Software Developer',
    date: 'Ongoing',
    category: 'development',
  },
];

export const skills: Skill[] = [
  { name: 'Python', category: 'Languages' },
  { name: 'Java', category: 'Languages' },
  { name: 'C', category: 'Languages' },
  { name: 'HTML/CSS', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },
  { name: 'Node.js', category: 'Languages' },
  { name: 'Docker', category: 'Technologies' },
  { name: 'VS Code', category: 'Tools' },
  { name: 'Eclipse', category: 'Tools' },
  { name: 'Ubuntu', category: 'Technologies' },
  { name: 'Windows', category: 'Technologies' },
  { name: 'REST APIs', category: 'Technologies' },
];

export const certificates: Certificate[] = [
  {
    id: '1',
    title: 'IT Virtuoso Club Co-ordinator',
    issuer: 'Global Academy Of Technology',
    date: 'Sept 2024 - Present',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80',
    link: 'https://github.com/meghanahj',
  },
  {
    id: '2',
    title: 'Full Stack Development',
    issuer: 'Course Certification',
    date: '2024',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80',
    link: 'https://github.com/meghanahj',
  },
  {
    id: '3',
    title: 'Python Programming',
    issuer: 'Course Certification',
    date: '2023',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80',
    link: 'https://github.com/meghanahj',
  },
  {
    id: '4',
    title: 'Data Structures',
    issuer: 'Course Certification',
    date: '2024',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    link: 'https://github.com/meghanahj',
  },
];

export const coursework = [
  'Data Structures',
  'Theory Of Computation',
  'Algorithms Analysis',
  'MySQL',
  'Full Stack (FrontEnd)',
  'Python Programming',
  'C Programming',
  'Java Programming',
  'Unix Programming',
];
