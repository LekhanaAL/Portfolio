import { useState, useEffect } from 'react';
import './index.css';
import { 
  EnvelopeIcon, 
  MapPinIcon,
  GlobeAltIcon,
  BeakerIcon,
  ServerIcon,
  EyeIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline';
type Project = {
  id: string;
  title: string;
  role: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  tech: string[];
  color: string;
  icon: typeof GlobeAltIcon;
  // Add real URLs here; buttons only appear for links that exist.
  links?: { demo?: string; source?: string };
};

// My projects
const projects: Project[] = [
  {
    id: 'alff-fmri',
    title: 'ALFF fMRI Classification',
    role: 'Undergraduate Research',
    period: 'Supervised by Prof. Bindiya A R, JSS STU',
    type: 'Neuroimaging ML',
    description: 'Classified two groups from resting-state fMRI using Amplitude of Low-Frequency Fluctuation (ALFF) features: 2,380 samples × 47,636 voxels. Focused on honest, leak-free evaluation in a setting with far more features than samples.',
    highlights: [
      'Compared MLP, SVM (RBF, 500 selected voxels), random forest and Naive Bayes models against a majority-class baseline',
      'Built a repeated stratified cross-validation pipeline with all preprocessing fitted inside each training fold, optional subject grouping and a permutation test',
      'Validated the pipeline on synthetic data: it recovers a planted signal and stays at chance on pure noise',
      'Found and fixed a double-scaling bug that invalidated the original comparison table, and diagnosed overfitting in the dense network',
      'Kept potentially identifiable clinical data out of the public repository; only analysis code is shared'
    ],
    tech: ['Python', 'scikit-learn', 'TensorFlow / Keras', 'NumPy', 'pandas'],
    color: 'from-rose-500 to-fuchsia-600',
    icon: BeakerIcon,
    links: { source: 'https://github.com/Lekhanaal1/ALFF-Under-Bindya-mam-' }
  },
  {
    id: 'deepwaternet',
    title: 'DeepWaterNet',
    role: 'Deep Learning',
    period: '2024 – 2025',
    type: 'Satellite Image Segmentation',
    description: 'A lightweight segmentation model that maps surface water in 6-band Sentinel-2 satellite imagery, with a web app, API and dashboard around it.',
    highlights: [
      'Water IoU of 0.956 on 31 held-out scenes, against 0.832 for the MNDWI index baseline',
      'MobileNetV2-style encoder with an ASPP decoder, 6.8M parameters',
      'Beats the baseline on 28 of 31 test scenes, with no acquisition shared between training and test sets',
      'Served through FastAPI and Flask, with a Streamlit dashboard and a React frontend'
    ],
    tech: ['TensorFlow / Keras', 'Python', 'FastAPI', 'Flask', 'Streamlit', 'React'],
    color: 'from-sky-500 to-cyan-600',
    icon: EyeIcon,
    links: { source: 'https://github.com/LekhanaAL/FYP' }
  },
  {
    id: 'yas-connect',
    title: 'YAS Connect',
    role: 'Full Stack Developer',
    period: 'June 2025 – Present',
    type: 'Community Platform',
    description: 'Built a community platform for devotees with interactive mapping and real-time features. Focused on creating a seamless user experience with privacy-first design.',
    highlights: [
      'Developed with Next.js, TypeScript, Tailwind CSS, Supabase, and Mapbox',
      'Implemented interactive devotee map with geolocation and privacy controls',
      'Solved API rate limiting issues with smart caching and upsert logic',
      'Delivered MVP in 1 week with continuous improvements based on user feedback',
      'Used AI tools (ChatGPT, Cursor) for code generation and debugging'
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Mapbox', 'OpenStreetMap'],
    color: 'from-blue-500 to-indigo-600',
    icon: GlobeAltIcon,
    links: { source: 'https://github.com/LekhanaAL/yas-connect' }
  },
  {
    id: 'dev-pulse',
    title: 'Dev Pulse',
    role: 'Backend Engineer',
    period: 'June 2025 – Present',
    type: 'Developer Dashboard',
    description: 'Created a microservices-based dashboard for tracking developer workflows. Built with scalability and observability in mind.',
    highlights: [
      'Architected microservices using Go, MongoDB, PostgreSQL, Docker',
      'Designed API gateway with NATS messaging for reliable communication',
      'Integrated Prometheus and Grafana for monitoring and alerting',
      'Optimized performance with database indexing and connection pooling',
      'Leveraged AI tools for architecture decisions and problem-solving'
    ],
    tech: ['Go', 'MongoDB', 'PostgreSQL', 'Docker', 'NATS', 'Prometheus', 'Grafana', 'Helm'],
    color: 'from-emerald-500 to-teal-600',
    icon: ServerIcon
  },
  {
    id: 'travel-chatbot',
    title: 'Travel Chatbot',
    role: 'AI Engineer',
    period: '2025',
    type: 'AI Travel Assistant',
    description: 'Developed an intelligent chatbot for travel planning using advanced AI techniques. Focused on creating autonomous research capabilities.',
    highlights: [
      'Built with FastAPI, GPT-3/4, LangChain, ChromaDB, FAISS',
      'Created intelligent itinerary planning and information retrieval system',
      'Implemented agentic workflows for autonomous research',
      'Built robust RAG pipelines for accurate information retrieval',
      'Designed scalable architecture for complex travel queries'
    ],
    tech: ['FastAPI', 'GPT-3/4', 'LangChain', 'ChromaDB', 'FAISS', 'Python'],
    color: 'from-purple-500 to-pink-600',
    icon: BeakerIcon
  }
];

// Public repositories that back the skills below.
const REPOS = {
  deepwaternet: { label: 'DeepWaterNet', url: 'https://github.com/LekhanaAL/FYP' },
  har: { label: 'Activity recognition', url: 'https://github.com/Lekhanaal1/DL-Project' },
  fmri: { label: 'fMRI classification', url: 'https://github.com/Lekhanaal1/ALFF-Under-Bindya-mam-' },
  policy: { label: 'MIT Policy Hackathon', url: 'https://github.com/Lekhanaal1/MITPolicyHackathon2025-InternetPolicy-Reform-Rangers' },
  yas: { label: 'YAS Connect', url: 'https://github.com/LekhanaAL/yas-connect' },
  portfolio: { label: 'This site', url: 'https://github.com/LekhanaAL/Portfolio' },
};

type Evidence = { label: string; url: string };
type Skill = {
  name: string;
  // Public code that shows the skill.
  repos?: Evidence[];
};

// Matches the Technical Skills section of my CV. Skills with public code link to it.
const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: 'ML / Vision',
    skills: [
      { name: 'TensorFlow / Keras', repos: [REPOS.deepwaternet, REPOS.har, REPOS.fmri] },
      { name: 'scikit-learn', repos: [REPOS.fmri, REPOS.har] },
      { name: 'RNNs (LSTM / GRU)', repos: [REPOS.har] },
      { name: 'OpenCV', repos: [REPOS.har] },
      { name: 'MediaPipe', repos: [REPOS.har] },
      { name: 'PyTorch' },
      { name: 'YOLO' },
      { name: 'Object tracking' },
    ],
  },
  {
    title: 'Edge AI',
    skills: [
      { name: 'NVIDIA Jetson' },
      { name: 'TensorRT' },
      { name: 'ONNX' },
      { name: 'GPU profiling' },
      { name: 'Real-time inference' },
    ],
  },
  {
    title: 'Backend / Data',
    skills: [
      { name: 'Python', repos: [REPOS.deepwaternet, REPOS.fmri, REPOS.policy] },
      { name: 'FastAPI', repos: [REPOS.deepwaternet] },
      { name: 'REST APIs', repos: [REPOS.deepwaternet] },
      { name: 'SQL', repos: [REPOS.deepwaternet] },
      { name: 'SQLite', repos: [REPOS.deepwaternet] },
      { name: 'PostgreSQL', repos: [REPOS.yas] },
      { name: 'pandas / geopandas', repos: [REPOS.policy, REPOS.fmri] },
      { name: 'Redis' },
      { name: 'DuckDB' },
      { name: 'MQTT' },
    ],
  },
  {
    title: 'Web',
    skills: [
      { name: 'TypeScript / JavaScript', repos: [REPOS.portfolio, REPOS.yas, REPOS.deepwaternet] },
      { name: 'React', repos: [REPOS.portfolio, REPOS.yas, REPOS.deepwaternet] },
      { name: 'Next.js', repos: [REPOS.yas] },
      { name: 'Tailwind CSS', repos: [REPOS.portfolio, REPOS.yas] },
      { name: 'Supabase', repos: [REPOS.yas] },
    ],
  },
  {
    title: 'Systems / DevOps',
    skills: [
      { name: 'GitHub Actions CI', repos: [REPOS.portfolio] },
      { name: 'Linux' },
      { name: 'Docker (multi-arch)' },
      { name: 'systemd' },
      { name: 'Nginx' },
      { name: 'pytest' },
      { name: 'Playwright' },
      { name: 'AWS' },
    ],
  },
];

const education = [
  {
    institution: 'JSS Science and Technology University',
    degree: 'Bachelor of Engineering – Computer Science',
    period: 'Aug 2021 – Jul 2025',
    location: 'Mysuru, India',
    cgpa: '8.65 / 10',
    electives: ['Automotive Instrumentation', 'Software Testing', 'Bio For Engineers']
  },
  {
    institution: 'Expert PU College',
    degree: 'Pre-University (PCMB)',
    period: '2019 – 2021',
    location: 'Mangalore, India',
    score: '97.6%'
  },
  {
    institution: 'Ananth International School',
    degree: 'ICSE (Secondary Education)',
    period: '2006 – 2019',
    location: 'Arsikere, India',
    score: '96.7%'
  }
];

const achievements = [
  { label: 'Chief Coordinator, Linux Club', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  { label: '8+ Projects Built', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
];

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
    } catch {
      // Storage can be unavailable (e.g. private mode); fall back to the system setting.
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors; the toggle still works for this visit.
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'experience', 'projects', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className={darkMode ? 'dark bg-neutral-950 text-neutral-100 font-sans' : 'bg-neutral-50 text-neutral-900 font-sans'}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Lekhana A L
              </h2>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {['hero', 'experience', 'projects', 'skills', 'education', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize text-sm font-medium transition-colors ${
                    activeSection === section
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-neutral-600 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
            <button
              aria-label="Toggle dark mode"
              className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
              onClick={() => setDarkMode(dm => !dm)}
            >
              {darkMode ? (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z"/>
                </svg>
              ) : (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5"/>
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div
              aria-hidden="true"
              className="w-32 h-32 mx-auto rounded-full border-4 border-blue-300 dark:border-blue-700 shadow-2xl mb-8 bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-4xl font-bold text-white"
            >
              LA
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-neutral-800 via-blue-700 to-indigo-800 dark:from-neutral-100 dark:via-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Lekhana A L
            </h1>
            <p className="text-xl md:text-2xl font-medium text-neutral-600 dark:text-neutral-300 mb-4">
              Software Engineer at Lifesigns MedTech
            </p>
            <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-3xl mx-auto mb-8">
              I work across deep learning, computer vision, edge AI and backend systems, currently in healthcare
              technology, taking ML software from development through testing to on-site deployment. My research
              interest is the robustness of vision models under real-world distribution shift.
            </p>
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              {achievements.map((achievement, idx) => (
                <span key={idx} className={`px-4 py-2 rounded-full text-sm font-semibold shadow-lg ${achievement.color}`}>
                  {achievement.label}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2 text-neutral-500 dark:text-neutral-400">
              <MapPinIcon className="w-5 h-5" />
              <span>Bengaluru, Karnataka, India</span>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Experience
            </h2>
          </div>
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-8 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <h3 className="text-2xl font-bold">Software Engineer</h3>
                <p className="text-lg text-blue-700 dark:text-blue-400 font-semibold">Lifesigns MedTech Pvt Ltd</p>
              </div>
              <div className="sm:text-right text-neutral-500 dark:text-neutral-400">
                <p>Nov 2025 – Present</p>
                <p>Bengaluru, India</p>
              </div>
            </div>
            <ul className="mt-6 space-y-2">
              {[
                'Develop machine-learning and edge-computing software for healthcare applications, across model integration, inference optimization, backend services and deployment',
                'Build backend services and data tooling in Python: REST APIs, relational databases, caching and containerized deployment',
                'Built internal analytics tooling that helps non-technical teams explore operational data',
                'Own testing and reliability practices: automated test suites, CI, code reviews and structured root-cause analysis across software and hardware',
                'Support on-site deployments: device setup, remote administration, documentation and runbooks, and cross-functional troubleshooting',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-neutral-600 dark:text-neutral-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Projects
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              Here are some projects I've worked on recently
            </p>
          </div>
          
          <div className="space-y-16">
            {projects.map((project, index) => {
              const Icon = project.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div key={project.id} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
                  {/* Project Visual */}
                  <div className={`flex-1 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className={`relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br ${project.color} p-1`}>
                      <div className="bg-white dark:bg-neutral-900 rounded-xl p-8 h-80 flex items-center justify-center">
                        <div className="text-center">
                          <Icon className="w-24 h-24 mx-auto mb-6 text-blue-600 dark:text-blue-400" />
                          <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                          <p className="text-neutral-600 dark:text-neutral-300">{project.type}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className={`flex-1 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-semibold rounded-full">
                            {project.role}
                          </span>
                          <span className="text-sm text-neutral-500 dark:text-neutral-400">
                            {project.period}
                          </span>
                        </div>
                        <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
                        <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3">What I built</h4>
                        <ul className="space-y-2">
                          {project.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-neutral-600 dark:text-neutral-300">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech, idx) => (
                            <span key={idx} className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-sm rounded-full">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {(project.links?.demo || project.links?.source) && (
                        <div className="flex gap-4 pt-4">
                          {project.links?.demo && (
                            <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300">
                              <EyeIcon className="w-5 h-5" />
                              View Project
                            </a>
                          )}
                          {project.links?.source && (
                            <a href={project.links.source} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-300">
                              <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                              Source Code
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Skills
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              What I work with, and where you can see it
            </p>
          </div>

          <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center max-w-3xl mx-auto -mt-8 mb-12">
            Where a project of mine uses a skill, the link below it goes to the code.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillGroups.map((group) => (
              <div key={group.title} className="bg-white dark:bg-neutral-900 rounded-2xl p-6 sm:p-8 shadow-xl border border-neutral-200 dark:border-neutral-800">
                <h3 className="text-2xl font-bold mb-6 text-blue-600 dark:text-blue-400">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-neutral-800 dark:text-neutral-200">{skill.name}</span>
                      </div>
                      {skill.repos && (
                        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                          {skill.repos.map((repo) => (
                            <a
                              key={repo.url}
                              href={repo.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              {repo.label} ↗
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Education
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
              My academic background
            </p>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-neutral-800 dark:to-neutral-700 rounded-2xl p-8 shadow-xl border border-neutral-200 dark:border-neutral-700">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {edu.institution}
                  </h3>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xl text-neutral-700 dark:text-neutral-300 mb-2">
                  {edu.degree}
                </p>
                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                  {edu.location}
                </p>
                {edu.cgpa && (
                  <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                    CGPA: {edu.cgpa}
                  </p>
                )}
                {edu.score && (
                  <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                    Score: {edu.score}
                  </p>
                )}
                {edu.electives && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-neutral-600 dark:text-neutral-400 mb-2">Electives:</p>
                    <div className="flex flex-wrap gap-2">
                      {edu.electives.map((elective, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white/50 dark:bg-neutral-700/50 text-neutral-700 dark:text-neutral-300 rounded-full text-sm">
                          {elective}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Get in touch
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-12 max-w-2xl mx-auto">
            I'm always interested in new opportunities and interesting projects.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 shadow-xl border border-neutral-200 dark:border-neutral-800">
              <EnvelopeIcon className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <a href="mailto:lekhanaal@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                lekhanaal@gmail.com
              </a>
            </div>
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 shadow-xl border border-neutral-200 dark:border-neutral-800">
              <MapPinIcon className="w-12 h-12 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-neutral-600 dark:text-neutral-300">Bengaluru, Karnataka, India</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <a href="https://github.com/Lekhanaal1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-all duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a href="https://linkedin.com/in/lekhana-a-l-6161b722a" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
            <a href="https://g.dev/Lekhana" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-all duration-300">
              <GlobeAltIcon className="w-5 h-5" />
              Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-neutral-600 dark:text-neutral-400">
            © {new Date().getFullYear()} Lekhana A L. Built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App; 