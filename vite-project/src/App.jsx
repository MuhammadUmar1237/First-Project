import { useEffect, useRef, useState } from 'react';
import profileImg from './assets/profile.jpg';
import './App.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const SKILL_GROUPS = [
  {
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    wide: true,
    delay: 80,
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js'],
    delay: 120,
  },
  {
    title: 'Database',
    items: ['MongoDB', 'PostgreSQL'],
    delay: 160,
  },
  {
    title: 'API Development',
    items: ['RESTful APIs', 'GraphQL'],
    delay: 200,
  },
  {
    title: 'Cloud & Deployment',
    items: ['AWS', 'Docker', 'CI/CD'],
    delay: 240,
  },
  {
    title: 'Version Control',
    items: ['Git', 'GitHub', 'GitLab'],
    delay: 280,
  },
  {
    title: 'Testing',
    items: ['Jest', 'React Testing Library'],
    delay: 320,
  },
];

const EXPERIENCES = [
  {
    role: 'Senior Full-Stack Engineer',
    company: 'Softvolta',
    location: 'Islamabad, Pakistan',
    period: 'April 2024 – Present',
    current: true,
    delay: 100,
    highlights: [
      'Design, develop, and maintain scalable, high-volume enterprise web applications using MongoDB, Express.js, React.js, Next.js, TypeScript, and Node.js',
      'Develop responsive, high-performance, and SEO-friendly frontend interfaces with React.js and Next.js utilizing SSR, Redux Toolkit, and reusable Tailwind CSS component libraries',
      'Build secure and scalable backend services, RESTful APIs, GraphQL endpoints, and third-party service integrations using Node.js and Express.js',
      'Optimize MongoDB and PostgreSQL database architectures, queries, and application performance via server-side caching, code splitting, lazy loading, and bundle optimization',
      'Implement real-time bidirectional features including instant notifications, live alert tracking, and messaging using Socket.io',
      'Manage application deployment, cloud infrastructure on AWS, Docker containerization, and automated CI/CD pipelines via GitHub Actions and GitLab CI',
      'Write unit and integration tests using Jest and React Testing Library to ensure reliability, troubleshoot complex technical issues, and resolve production-level bugs',
      'Conduct pull request code reviews, manage Git branching workflows, mentor junior developers, contribute to microservices and architectural decisions, and collaborate with UI/UX designers, product managers, and QA teams',
      'Take end-to-end ownership of projects from technical planning and estimation through production deployment within Agile sprints',
    ],
  },
  {
    role: 'Full-Stack MERN Developer',
    company: 'Ewarenet',
    location: 'Islamabad, Pakistan',
    period: 'May 2022 – Feb 2024',
    current: false,
    delay: 200,
    highlights: [
      'Designed, built, and secured scalable RESTful APIs in Node.js and Express.js for appointment scheduling, user identity management, patient workflows, and automated reporting',
      'Engineered optimized MongoDB schemas, Mongoose data access layers, indexing strategies, and multi-stage aggregation pipelines alongside PostgreSQL relational queries to improve performance',
      'Implemented end-to-end application security through JWT authentication, OAuth 2.0 authorization flows, request validation, secure coding practices, and multi-tier Role-Based Access Control (RBAC)',
      'Developed responsive React.js single-page applications and integrated third-party APIs while adhering to clean data structures, algorithms, and design patterns',
      'Wrote unit tests, debugged production issues, and collaborated with cross-functional teams using Git, GitHub/GitLab version control, and Agile/Scrum practices',
    ],
  },
];

const PROJECTS = [
  {
    index: '01',
    title: 'Healthcare Management Platform',
    description:
      'A modular platform for patient onboarding, doctor rosters, appointments, billing, and clinical workflows. It includes SSR dashboards with analytics and real-time notifications.',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    delay: 80,
  },
  {
    index: '02',
    title: 'Hospital Management System',
    description:
      'A unified system with separate portals for admins, medical staff, and patients, secured with JWT and fine-grained RBAC. MongoDB performance improved through compound indexes and caching.',
    stack: ['MERN', 'Redux Toolkit', 'MUI'],
    delay: 160,
  },
  {
    index: '03',
    title: 'Vaccination Management System',
    description:
      'Backend and frontend for vaccine inventory tracking, automated slot scheduling, patient records, and digital immunization certificates, with a reusable UI component library.',
    stack: ['MERN', 'Next.js', 'Tailwind CSS'],
    delay: 240,
  },
];

function App() {
  const [isReady, setIsReady] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });

  const navRef = useRef(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setIsReady(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const prepareRevealEl = (el) => {
      const duration = el.getAttribute('data-duration') || '750';
      const delay = el.getAttribute('data-delay') || '0';
      el.style.setProperty('--reveal-duration', `${duration}ms`);
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    };

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px' }
    );

    const observeRevealEl = (el) => {
      if (el.classList.contains('is-visible')) return;
      prepareRevealEl(el);
      revealObserver.observe(el);
    };

    document.querySelectorAll('[data-reveal]').forEach(observeRevealEl);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches('[data-reveal]')) observeRevealEl(node);
          node.querySelectorAll('[data-reveal]').forEach(observeRevealEl);
        });
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const sectionEls = document.querySelectorAll('main section[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sectionEls.forEach((section) => sectionObserver.observe(section));

    return () => {
      mutationObserver.disconnect();
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formStatus.message) {
      setFormStatus({ type: '', message: '' });
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({ type: 'error', message: 'Please fill in your name, email, and message.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setFormStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    setFormStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send message right now. Please email directly.');
      }

      setFormStatus({
        type: 'success',
        message: 'Message sent successfully. Thank you for reaching out!',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: error?.message || 'Unable to send message right now. Please email directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`portfolio-root ${isReady ? 'is-ready' : ''}`}>
      {/* Floating Pill Navbar */}
      <header
        ref={navRef}
        className="navbar-wrapper hero-enter"
        style={{ '--enter-delay': '0.05s', '--enter-duration': '0.7s' }}
      >
        <nav className="navbar" aria-label="Primary Navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => setActiveSection(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className={`mobile-menu-btn ${mobileMenuOpen ? 'is-open' : ''}`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>

        <div className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveSection(item.id);
                setMobileMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <main className="portfolio-layout">
        {/* Hero Section */}
        <section id="home" className="hero portfolio-panel">
          <p className="panel-label">01 · HERO SECTION</p>
          <div className="container panel-frame hero-container">
            <div className="availability-pill">
              <span className="availability-dot" />
              Available for Full Stack Developer Project
            </div>

            <div
              className="avatar-wrap hero-enter"
              style={{ '--enter-delay': '0.16s', '--enter-duration': '0.75s' }}
            >
              <div className="avatar-ring">
                <img
                  src={profileImg}
                  alt="Muhammad Umar - Senior Full-Stack Engineer"
                  className="avatar-img"
                />
              </div>
              <span className="avatar-badge" aria-hidden="true">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </span>
            </div>

            <h1
              className="hero-title hero-enter"
              style={{ '--enter-delay': '0.3s', '--enter-duration': '0.8s' }}
            >
              <span className="hero-intro">Hi, I&apos;m Muhammad Umar</span>
              <span className="hero-role">
                Senior Full-Stack Software Engineer<span className="accent-dot">.</span>
              </span>
            </h1>

            <p
              className="hero-subtitle hero-enter"
              style={{ '--enter-delay': '0.44s', '--enter-duration': '0.8s' }}
            >
              Senior Full-Stack Software Engineer with 4+ years of professional experience
              specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js), Next.js,
              TypeScript, and cloud-based application development. Based in Islamabad, Pakistan.
            </p>

            <div className="hero-tech-tags" aria-label="Core technologies">
              {['React.js', 'Next.js', 'Node.js', 'MongoDB', 'TypeScript', 'Tailwind CSS'].map(
                (tech) => (
                  <span key={tech}>{tech}</span>
                )
              )}
            </div>

            <div className="hero-actions">
              <a href="#projects" className="hero-primary-btn">
                View My Works <span aria-hidden="true">→</span>
              </a>
              <a href="#contact" className="hero-secondary-btn">
                Contact Me
              </a>
            </div>

            <a href="#about" className="scroll-cue">
              <span>Scroll Down</span>
              <span className="scroll-arrow" aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        {/* About & Skills Section */}
        <section id="about" className="section portfolio-panel">
          <p className="panel-label">02 · ABOUT &amp; SKILLS</p>
          <div className="container panel-frame">
            <div className="section-header" data-reveal="up" data-duration="750">
              <span className="section-eyebrow">About</span>
              <h2 className="section-title">
                About Me<span className="accent-dot">.</span>
              </h2>
            </div>

            <div className="about-card card" data-reveal="up" data-delay="100" data-duration="800">
              <p className="about-text">
                Senior Full-Stack Software Engineer with 4+ years of professional experience
                specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js), Next.js,
                TypeScript, and cloud-based application development. Proven expertise in designing,
                developing, and maintaining scalable web applications, high-performance responsive
                frontend interfaces, secure RESTful APIs and GraphQL services, and optimized
                database architectures across MongoDB and PostgreSQL. Strong command of data
                structures, algorithms, design patterns, microservices architecture, and scalable
                system design, alongside hands-on experience in application security (JWT, OAuth,
                RBAC, secure coding practices), AWS, Docker, CI/CD pipelines, and automated
                unit/integration testing with Jest and React Testing Library. Skilled in
                Git/GitHub/GitLab workflows, code reviews, production-level debugging,
                cross-functional collaboration (UI/UX, Product, QA), mentoring junior developers,
                and taking full end-to-end project ownership from technical planning to production
                deployment.
              </p>
            </div>

            <div className="skills-block">
              <div data-reveal="up" data-delay="100" data-duration="750">
                <h3 className="subsection-title">Skills</h3>
              </div>

              <div className="skills-grid">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className={`skill-card card ${group.wide ? 'skill-card-wide' : ''}`}
                    data-reveal="up"
                    data-delay={group.delay}
                    data-duration="750"
                  >
                    <h4 className="skill-card-title">{group.title}</h4>
                    <div className="skill-tags">
                      {group.items.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section portfolio-panel">
          <p className="panel-label">03 · SELECTED PROJECTS</p>
          <div className="container panel-frame">
            <div className="section-header" data-reveal="up" data-duration="750">
              <span className="section-eyebrow">Projects</span>
              <h2 className="section-title">
                Selected Projects<span className="accent-dot">.</span>
              </h2>
            </div>

            <div className="projects-grid">
              {PROJECTS.map((project) => (
                <article
                  key={project.index}
                  className="project-card card"
                  data-reveal="up"
                  data-delay={project.delay}
                  data-duration="800"
                >
                  <div className={`project-preview project-preview-${project.index}`} aria-hidden="true">
                    <div className="preview-sidebar">
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="preview-screen">
                      <div className="preview-topbar">
                        <span />
                        <i />
                      </div>
                      <div className="preview-stat-row">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="preview-chart">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                  </div>
                  <div className="project-title-row">
                    <span className="project-index">{project.index}</span>
                    <h3 className="project-title">{project.title}</h3>
                  </div>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-links" aria-hidden="true">
                    <span className="project-link project-link-primary">Live Demo ↗</span>
                    <span className="project-link">GitHub ↗</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section portfolio-panel">
          <p className="panel-label">04 · EXPERIENCE &amp; CONTACT</p>
          <div className="container panel-frame">
            <div className="section-header" data-reveal="up" data-duration="750">
              <span className="section-eyebrow">Experience</span>
              <h2 className="section-title">
                Work Experience<span className="accent-dot">.</span>
              </h2>
            </div>

            <div className="timeline">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.company}
                  className="timeline-card card"
                  data-reveal="up"
                  data-delay={exp.delay}
                  data-duration="800"
                >
                  <div
                    className={`timeline-marker ${exp.current ? '' : 'muted'}`}
                    aria-hidden="true"
                  />
                  <div className="timeline-top">
                    <div>
                      <h3 className="role-title">{exp.role}</h3>
                      <p className="company-name">
                        {exp.company}
                        {exp.location ? (
                          <span className="company-location"> · {exp.location}</span>
                        ) : null}
                      </p>
                    </div>
                    <span className="date-pill">{exp.period}</span>
                  </div>
                  <ul className="timeline-highlights">
                    {exp.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

          </div>
        </section>

        <section id="contact" className="section portfolio-panel contact-section">
          <div className="container panel-frame">
            <div className="contact-wrapper">
              <div className="contact-head" data-reveal="up" data-duration="750">
                <span className="section-eyebrow">Contact Me</span>
                <h2 className="contact-heading">Contact Me</h2>
              </div>

              <div
                className="contact-form-card"
                data-reveal="up"
                data-delay="120"
                data-duration="800"
              >
                <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
                  <div className="form-field-row">
                    <div className="form-field">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Name"
                        aria-label="Enter your name"
                        className="form-input"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email"
                        aria-label="Enter your email"
                        className="form-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Message"
                      aria-label="Enter your message"
                      className="form-textarea"
                      required
                    />
                  </div>

                  <div className="form-footer-row">
                    <button type="submit" className="submit-btn" disabled={submitting}>
                      <span>{submitting ? 'Sending...' : 'Submit Message'}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    </button>

                    {formStatus.message ? (
                      <p className={`form-status ${formStatus.type}`} role="status">
                        {formStatus.message}
                      </p>
                    ) : null}
                  </div>
                </form>
              </div>

            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
