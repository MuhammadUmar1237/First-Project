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
    items: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'Material UI'],
    delay: 80,
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.io', 'Microservices'],
    delay: 140,
  },
  {
    title: 'Database',
    items: ['MongoDB', 'Mongoose', 'Aggregation Pipelines', 'Indexing'],
    delay: 200,
  },
  {
    title: 'Security',
    items: ['JWT', 'OAuth 2.0', 'RBAC'],
    delay: 260,
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub Actions', 'Webpack', 'Vite', 'Agile/Scrum'],
    delay: 320,
    wide: true,
  },
];

const EXPERIENCES = [
  {
    role: 'Senior Full-Stack MERN Developer',
    company: 'CloudQuik',
    period: 'April 2024 – Present',
    current: true,
    delay: 100,
    summary:
      'Building and maintaining enterprise web applications with Next.js, React, Node.js, and MongoDB. I implement real-time notifications and messaging, improve performance with caching, code splitting, and lazy loading, and manage CI/CD pipelines through GitHub Actions.',
  },
  {
    role: 'Full-Stack MERN Developer',
    company: 'Ewarenet',
    period: 'May 2022 – February 2024',
    current: false,
    delay: 200,
    summary:
      'Designed secure REST APIs for appointment scheduling, user management, and reporting. Optimized MongoDB schemas and aggregation pipelines, implemented JWT/OAuth 2.0 security with RBAC, and built responsive React applications.',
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
  const [resumeOpen, setResumeOpen] = useState(false);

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
    const revealEls = document.querySelectorAll('[data-reveal]');
    revealEls.forEach((el) => {
      const duration = el.getAttribute('data-duration') || '750';
      const delay = el.getAttribute('data-delay') || '0';
      el.style.setProperty('--reveal-duration', `${duration}ms`);
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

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

    sectionEls.forEach((sec) => sectionObserver.observe(sec));

    return () => {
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

  useEffect(() => {
    if (!resumeOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setResumeOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [resumeOpen]);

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
      {/* Subtle Ambient Shapes */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="blob blob-left" />
        <div className="blob blob-right" />
      </div>

      {/* Floating Pill Navbar */}
      <header
        ref={navRef}
        className="navbar-wrapper hero-enter"
        style={{ '--enter-delay': '0.05s', '--enter-duration': '0.7s' }}
      >
        <nav className="navbar" aria-label="Primary Navigation">
          <a href="#home" className="nav-logo" aria-label="Muhammad Umar Home">
            U
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="resume-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                setResumeOpen(true);
              }}
            >
              <span>Resume</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </button>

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
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="hero">
          <div className="container hero-container">
            <div
              className="avatar-wrap hero-enter"
              style={{ '--enter-delay': '0.16s', '--enter-duration': '0.75s' }}
            >
              <div className="avatar-ring">
                <img
                  src={profileImg}
                  alt="Muhammad Umar - Senior Full-Stack MERN Developer"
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
              Hi, I&apos;m a Full-Stack MERN Developer<span className="accent-dot">.</span>
            </h1>

            <p
              className="hero-subtitle hero-enter"
              style={{ '--enter-delay': '0.44s', '--enter-duration': '0.8s' }}
            >
              I&apos;m Muhammad Umar, a Senior Full-Stack MERN Developer with 4+ years of
              experience building scalable, secure, and SEO-friendly web applications. Based in
              Islamabad, Pakistan.
            </p>

            <div
              className="hero-socials hero-enter"
              style={{ '--enter-delay': '0.58s', '--enter-duration': '0.75s' }}
            >
              <a
                href="https://github.com/MuhammadUmar1237"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>

              <a
                href="mailto:umarprogrammer24@gmail.com"
                className="social-icon-btn"
                aria-label="Email"
                title="umarprogrammer24@gmail.com"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>

          <a
            href="#about"
            className="scroll-cue hero-enter"
            style={{ '--enter-delay': '0.74s', '--enter-duration': '0.8s' }}
            aria-label="Scroll down"
          >
            <span>Scroll Down</span>
            <span className="scroll-arrow">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </span>
          </a>
        </section>

        {/* About & Skills Section */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-header" data-reveal="up" data-duration="750">
              <span className="section-eyebrow">About</span>
              <h2 className="section-title">
                About Me<span className="accent-dot">.</span>
              </h2>
            </div>

            <div className="about-card card" data-reveal="up" data-delay="100" data-duration="800">
              <p className="about-text">
                I&apos;m a results-driven Full-Stack Developer specializing in the MERN stack and
                Next.js. I build high-performance REST APIs, server-side rendered web applications,
                and real-time features using Socket.io. I also implement secure authentication with
                JWT, OAuth 2.0, and role-based access control (RBAC). I have hands-on experience
                with MongoDB schema design, query optimization, and CI/CD pipelines using GitHub
                Actions, and I work comfortably in Agile teams.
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
        <section id="projects" className="section">
          <div className="container">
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
                  <span className="project-index">{project.index}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section">
          <div className="container">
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
                      <p className="company-name">{exp.company}</p>
                    </div>
                    <span className="date-pill">{exp.period}</span>
                  </div>
                  <p className="timeline-desc">{exp.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Me Section */}
        <section id="contact" className="section contact-section">
          <div className="container">
            <div className="contact-wrapper">
              <div className="contact-head" data-reveal="up" data-duration="750">
                <div className="contact-pill">
                  <span className="contact-pill-icon" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      <line x1="8" y1="9" x2="16" y2="9" />
                      <line x1="8" y1="13" x2="13" y2="13" />
                    </svg>
                  </span>
                  <span>Have Questions Or Ideas? Let&apos;s Talk!</span>
                </div>
                <h2 className="contact-heading">Contact Me</h2>
              </div>

              <div
                className="contact-form-card"
                data-reveal="up"
                data-delay="120"
                data-duration="800"
              >
                <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
                  <div className="form-field">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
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
                      placeholder="Enter your email"
                      aria-label="Enter your email"
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Enter your message"
                      aria-label="Enter your message"
                      className="form-textarea"
                      required
                    />
                  </div>

                  <div className="form-footer-row">
                    <button type="submit" className="submit-btn" disabled={submitting}>
                      <span>{submitting ? 'Sending...' : 'Submit'}</span>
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

              <div
                className="contact-direct-links"
                data-reveal="up"
                data-delay="180"
                data-duration="750"
              >
                <a href="mailto:umarprogrammer24@gmail.com" className="direct-link">
                  umarprogrammer24@gmail.com
                </a>
                <span className="direct-sep" aria-hidden="true">
                  ·
                </span>
                <a
                  href="https://github.com/MuhammadUmar1237"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="direct-link"
                >
                  github.com/MuhammadUmar1237
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-copy">© 2026 Muhammad Umar · Islamabad, Pakistan</p>
        </div>
      </footer>

      {/* CV / Resume Preview Modal */}
      {resumeOpen ? (
        <div
          className="resume-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Muhammad Umar Resume"
          onClick={() => setResumeOpen(false)}
        >
          <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
            <div className="resume-modal-header">
              <span className="resume-modal-title">Resume</span>
              <div className="resume-modal-actions">
                <a
                  href="/Muhammad_Umar_Resume.pdf"
                  download="Muhammad_Umar_Resume.pdf"
                  className="resume-download-btn"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  className="resume-close-btn"
                  aria-label="Close resume"
                  onClick={() => setResumeOpen(false)}
                >
                  ×
                </button>
              </div>
            </div>

            <div className="resume-modal-body">
              <iframe
                src="/Muhammad_Umar_Resume.pdf#toolbar=0&navpanes=0"
                title="Muhammad Umar Resume PDF"
                className="resume-iframe"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
