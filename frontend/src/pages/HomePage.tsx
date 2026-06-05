import { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { api } from '../lib/api';
import { fallbackCertifications, fallbackPortfolio, fallbackProjects, fallbackTestimonials } from '../data/fallback';
import { Certification, PortfolioPayload, Project, Testimonial } from '../types';
import { Button, GlassCard, Input, Modal, Pill, SectionLink, SectionShell, Textarea } from '../components/System';

const projectPageSize = 6;
const navItems = ['about', 'skills', 'projects', 'experience', 'contact'];

function useTypingText(words: string[]) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const speed = deleting ? 38 : 72;
    const timer = window.setTimeout(() => {
      setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      if (!deleting && text === current) {
        window.setTimeout(() => setDeleting(true), 1000);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((value) => value + 1);
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [deleting, index, text, words]);

  return text;
}

const skillTone = (category: string) => {
  const value = category.toLowerCase();
  if (value.includes('cloud') || value.includes('devops')) return 'gold';
  if (value.includes('database') || value.includes('monitor')) return 'teal';
  return 'ash';
};

export default function HomePage() {
  const [portfolio, setPortfolio] = useState<PortfolioPayload>(fallbackPortfolio);
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [certifications, setCertifications] = useState<Certification[]>(fallbackCertifications);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(fallbackTestimonials);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [tech, setTech] = useState('All');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'alpha'>('newest');
  const [page, setPage] = useState(1);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [contactState, setContactState] = useState({ name: '', email: '', subject: '', message: '' });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertification, setSelectedCertification] = useState<Certification | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const typing = useTypingText(['Cloud Infrastructure', 'CI/CD Pipelines', 'DevOps Automation', 'Backend Platforms']);

  useEffect(() => {
    Promise.all([
      api.getPortfolio().catch(() => fallbackPortfolio),
      api.getProjects('?limit=100').catch(() => ({ projects: fallbackProjects, total: fallbackProjects.length, page: 1, pages: 1 })),
      api.getCertifications().catch(() => fallbackCertifications),
      api.getTestimonials().catch(() => fallbackTestimonials)
    ])
      .then(([portfolioData, projectData, certificationData, testimonialData]) => {
        setPortfolio(portfolioData as PortfolioPayload);
        setProjects((projectData as { projects: Project[] }).projects);
        setCertifications(certificationData as Certification[]);
        setTestimonials(testimonialData as Testimonial[]);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!testimonials.length) return;
    const timer = window.setInterval(() => setTestimonialIndex((value) => (value + 1) % testimonials.length), 5200);
    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  useEffect(() => {
    const updateCursor = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  const allTech = useMemo(() => ['All', ...Array.from(new Set(projects.flatMap((project) => project.technologies))).sort()], [projects]);
  const allCategories = useMemo(() => ['All', ...Array.from(new Set(projects.map((project) => project.category || 'Other'))).sort()], [projects]);

  const filteredProjects = useMemo(() => {
    const searchValue = search.toLowerCase().trim();
    const filtered = projects.filter((project) => {
      const haystack = `${project.title} ${project.description} ${project.technologies.join(' ')}`.toLowerCase();
      const matchesSearch = !searchValue || haystack.includes(searchValue);
      const matchesTech = tech === 'All' || project.technologies.includes(tech);
      const matchesCategory = category === 'All' || (project.category || 'Other') === category;
      return matchesSearch && matchesTech && matchesCategory;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'alpha') return a.title.localeCompare(b.title);
      const aDate = new Date(a.createdAt || 0).getTime();
      const bDate = new Date(b.createdAt || 0).getTime();
      return sortBy === 'newest' ? bDate - aDate : aDate - bDate;
    });
  }, [category, projects, search, sortBy, tech]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / projectPageSize));
  const paginatedProjects = filteredProjects.slice((page - 1) * projectPageSize, page * projectPageSize);

  useEffect(() => {
    setPage(1);
  }, [search, tech, category, sortBy]);

  const handleContactSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await api.sendContact(contactState);
      toast.success('Message sent. I will get back to you shortly.');
      setContactState({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send message');
    }
  };

  return (
    <>
      <Helmet>
        <title>Sameer Vaidhraj | Cloud & DevOps Engineer</title>
        <meta name="description" content={portfolio.profile.summary} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: portfolio.profile.name,
            jobTitle: portfolio.profile.title,
            email: portfolio.profile.email,
            address: portfolio.profile.location,
            sameAs: [portfolio.profile.github, portfolio.profile.linkedin]
          })}
        </script>
      </Helmet>

      <div className="cursor-dot" style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }} />
      <div className="cursor-ring" style={{ transform: `translate(${cursor.x - 17}px, ${cursor.y - 17}px)` }} />

      <header className="lux-nav">
        <div className="container-shell flex min-h-[74px] items-center justify-between gap-4">
          <a href="#home" className="font-display text-2xl font-semibold text-cream">SV</a>
          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item}`} className="nav-link capitalize">{item}</a>
            ))}
            <a href="/admin" className="nav-link">Admin</a>
          </nav>
          <button
            className="grid h-10 w-10 place-items-center border border-white/10 md:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            type="button"
            aria-label="Toggle navigation"
          >
            <span className="relative h-4 w-5">
              <span className={`absolute left-0 top-0 h-px w-5 bg-cream transition ${mobileOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`absolute left-0 top-2 h-px w-5 bg-cream transition ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-4 h-px w-5 bg-cream transition ${mobileOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
        {mobileOpen ? (
          <div className="mobile-menu md:hidden">
            <div className="container-shell grid gap-4 py-5">
              {[...navItems, 'admin'].map((item) => (
                <a key={item} href={item === 'admin' ? '/admin' : `#${item}`} className="nav-link capitalize" onClick={() => setMobileOpen(false)}>
                  {item}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main className="container-shell">
        <section id="home" className="hero-lux relative">
          <div>
            <p className="hero-label hero-stagger">Available for work</p>
            <h1 className="hero-title hero-stagger">
              Sameer <em>Vaidhraj</em>
            </h1>
            <p className="type-line hero-stagger mt-6">{typing}<span className="animate-pulse">|</span></p>
            <p className="hero-copy hero-stagger mt-6">{portfolio.profile.summary}</p>
            <div className="hero-stagger mt-8 flex flex-wrap gap-3">
              <Button as="a" href="#projects" variant="primary">View Projects</Button>
              <Button as="a" href="/resume.pdf" download variant="ghost">Download Resume</Button>
              <Button as="a" href="#contact" variant="quiet">Contact Me</Button>
            </div>
            <div className="hero-stagger mt-7 flex flex-wrap gap-3">
              <SectionLink href={portfolio.profile.github}>GitHub</SectionLink>
              <SectionLink href={portfolio.profile.linkedin}>LinkedIn</SectionLink>
              <span className="link-chip">{portfolio.profile.location}</span>
            </div>
          </div>

          <div className="geometric-wrap">
            <div className="geo-orbit" />
            <div className="geo-diamond" />
            <div className="geo-core" />
            <GlassCard className="absolute bottom-4 left-0 right-0 mx-auto max-w-[22rem] p-5">
              <p className="font-mono-lux text-xs uppercase tracking-[0.25em] text-gold">Portfolio focus</p>
              <p className="mt-3 text-sm leading-7 text-muted-lux">
                Cloud, DevOps, backend reliability, infrastructure automation, and production-minded delivery.
              </p>
            </GlassCard>
          </div>
          <div className="scroll-cue"><span /></div>
        </section>

        <SectionShell id="about" eyebrow="About me" title="Engineer with a delivery mindset" backdrop="ABOUT">
          <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
            <div>
              <div className="relative aspect-square border border-gold/40 bg-[linear-gradient(135deg,rgba(201,168,76,0.18),rgba(255,255,255,0.025))] p-5">
                <div className="grid h-full place-items-center border border-white/10">
                  <span className="font-display text-7xl text-gold">SV</span>
                </div>
                <span className="absolute -left-1 -top-1 h-10 w-10 border-l border-t border-gold" />
                <span className="absolute -right-1 -top-1 h-10 w-10 border-r border-t border-gold" />
                <span className="absolute -bottom-1 -left-1 h-10 w-10 border-b border-l border-gold" />
                <span className="absolute -bottom-1 -right-1 h-10 w-10 border-b border-r border-gold" />
              </div>
              <h3 className="mt-5 font-display text-3xl text-cream">{portfolio.profile.name}</h3>
              <p className="font-mono-lux text-xs uppercase tracking-[0.25em] text-gold">{portfolio.profile.title}</p>
            </div>
            <div>
              <p className="text-lg leading-9 text-cream/85">{portfolio.profile.summary}</p>
              <p className="mt-5 leading-8 text-muted-lux">
                I enjoy turning rough infrastructure needs into clean, repeatable systems: automated deployments, observable services, sensible cloud architecture, and backend workflows that hold up when real users arrive.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {portfolio.stats.map((stat) => (
                  <GlassCard key={stat.label} className="p-5 text-center">
                    <div className="font-display text-5xl text-gold">{stat.value}+</div>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-lux">{stat.label}</p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </SectionShell>

        <SectionShell id="skills" eyebrow="What I use" title="Technical vocabulary" backdrop="SKILLS">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {portfolio.skills.map((group) => (
              <GlassCard key={group.category} className="p-6">
                <h3 className="font-display text-3xl text-cream">{group.category}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Pill key={item} tone={skillTone(group.category)}>{item}</Pill>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="projects" eyebrow="Selected work" title="Projects with real engineering shape" backdrop="PROJECTS">
          <GlassCard className="mb-7 p-5">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="flex flex-wrap gap-2">
                {allCategories.map((value) => (
                  <button key={value} className={`filter-button ${category === value ? 'filter-button-active' : ''}`} onClick={() => setCategory(value)} type="button">
                    {value}
                  </button>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-3 lg:w-[31rem]">
                <Input placeholder="Search" value={search} onChange={(event) => setSearch(event.target.value)} />
                <select className="field-lux" value={tech} onChange={(event) => setTech(event.target.value)}>
                  {allTech.map((value) => <option key={value}>{value}</option>)}
                </select>
                <select className="field-lux" value={sortBy} onChange={(event) => setSortBy(event.target.value as typeof sortBy)}>
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="alpha">A-Z</option>
                </select>
              </div>
            </div>
          </GlassCard>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {paginatedProjects.map((project, index) => (
              <motion.article
                key={`${project.title}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                className="editorial-card project-card flex h-full flex-col"
              >
                <div className={`project-thumb thumb-${index % 4}`}>
                  <div className="project-overlay">
                    <p className="text-sm leading-6 text-cream/80">{project.description}</p>
                    <div className="mt-4 flex gap-3">
                      <button className="link-chip" onClick={() => setSelectedProject(project)} type="button">Details</button>
                      {project.githubLink ? <a className="link-chip" href={project.githubLink} target="_blank" rel="noreferrer">GitHub</a> : null}
                      {project.liveLink ? <a className="link-chip" href={project.liveLink} target="_blank" rel="noreferrer">Live</a> : null}
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <Pill tone="gold">{project.category || 'General'}</Pill>
                    {project.featured ? <span className="font-mono-lux text-xs uppercase tracking-[0.18em] text-gold">Featured</span> : null}
                  </div>
                  <h3 className="mt-5 font-display text-3xl leading-none text-cream">{project.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-muted-lux">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((item) => <Pill key={item} tone="ash">{item}</Pill>)}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-7 flex items-center justify-center gap-3">
            <Button disabled={page === 1} onClick={() => setPage((value) => value - 1)} type="button">Previous</Button>
            <span className="font-mono-lux text-xs uppercase tracking-[0.2em] text-muted-lux">Page {page} of {totalPages}</span>
            <Button disabled={page === totalPages} onClick={() => setPage((value) => value + 1)} type="button">Next</Button>
          </div>
        </SectionShell>

        <SectionShell id="experience" eyebrow="Experience" title="Where the systems got sharper" backdrop="TIMELINE">
          <div className="timeline grid gap-8">
            {portfolio.experience.map((item, index) => (
              <motion.div
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="timeline-item"
              >
                <span className="timeline-dot" />
                <GlassCard className="p-6">
                  <p className="font-mono-lux text-xs uppercase tracking-[0.22em] text-gold">{item.duration}</p>
                  <h3 className="mt-3 font-display text-3xl text-cream">{item.role}</h3>
                  <p className="text-muted-lux">{item.company}</p>
                  <ul className="mt-5 space-y-3 text-sm leading-7 text-cream/75">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{point}</li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="certifications" eyebrow="Credentials" title="Proof of steady learning" backdrop="CERTS">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {certifications.map((certification) => (
              <GlassCard key={certification.title} className="p-6">
                <p className="font-mono-lux text-xs uppercase tracking-[0.22em] text-gold">{certification.issuer}</p>
                <h3 className="mt-4 font-display text-3xl leading-tight text-cream">{certification.title}</h3>
                <p className="mt-3 text-muted-lux">Issue date: {certification.issueDate}</p>
                <button className="link-chip mt-5" onClick={() => setSelectedCertification(certification)} type="button">Preview</button>
              </GlassCard>
            ))}
          </div>
        </SectionShell>

        <SectionShell id="contact" eyebrow="Contact" title="Let's work together" backdrop="CONTACT">
          <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="max-w-md text-lg leading-8 text-cream/82">
                Send a note if you want to discuss cloud infrastructure, DevOps automation, backend platforms, or a portfolio-worthy build.
              </p>
              <div className="mt-8 grid gap-3">
                <SectionLink href={`mailto:${portfolio.profile.email}`}>Email: {portfolio.profile.email}</SectionLink>
                <SectionLink href={portfolio.profile.github}>GitHub: sameervaidhraj</SectionLink>
                <SectionLink href={portfolio.profile.linkedin}>LinkedIn: Sameer Vaidhraj</SectionLink>
              </div>
              {testimonials.length ? (
                <GlassCard className="mt-8 p-6">
                  <p className="font-mono-lux text-xs uppercase tracking-[0.22em] text-gold">{testimonials[testimonialIndex]?.company}</p>
                  <p className="mt-4 text-lg leading-8 text-cream/82">"{testimonials[testimonialIndex]?.feedback}"</p>
                  <p className="mt-4 text-sm text-muted-lux">{testimonials[testimonialIndex]?.name}, {testimonials[testimonialIndex]?.designation}</p>
                </GlassCard>
              ) : null}
            </div>
            <GlassCard className="p-6">
              <form className="grid gap-4" onSubmit={handleContactSubmit}>
                <div className="grid gap-4 md:grid-cols-2">
                  <Input placeholder="Name" value={contactState.name} onChange={(event) => setContactState({ ...contactState, name: event.target.value })} required />
                  <Input placeholder="Email" type="email" value={contactState.email} onChange={(event) => setContactState({ ...contactState, email: event.target.value })} required />
                </div>
                <Input placeholder="Subject" value={contactState.subject} onChange={(event) => setContactState({ ...contactState, subject: event.target.value })} required />
                <Textarea placeholder="Message" value={contactState.message} onChange={(event) => setContactState({ ...contactState, message: event.target.value })} required />
                <Button variant="primary" type="submit" className="w-full">Send Message</Button>
              </form>
            </GlassCard>
          </div>
        </SectionShell>
      </main>

      <footer className="border-t border-white/10 py-7">
        <div className="container-shell flex flex-col gap-4 text-sm text-muted-lux md:flex-row md:items-center md:justify-between">
          <p className="font-display text-xl text-cream">Sameer Vaidhraj</p>
          <p>Built with care using React, Express, and MongoDB.</p>
          <div className="flex gap-4">
            <a href={portfolio.profile.github}>GitHub</a>
            <a href={portfolio.profile.linkedin}>LinkedIn</a>
            <a href={`mailto:${portfolio.profile.email}`}>Email</a>
          </div>
        </div>
      </footer>

      <Modal open={Boolean(selectedProject)} title={selectedProject?.title || ''} onClose={() => setSelectedProject(null)}>
        {selectedProject ? (
          <div className="grid gap-5">
            <p className="leading-8 text-muted-lux">{selectedProject.description}</p>
            <div className="flex flex-wrap gap-2">{selectedProject.technologies.map((item) => <Pill key={item}>{item}</Pill>)}</div>
          </div>
        ) : null}
      </Modal>

      <Modal open={Boolean(selectedCertification)} title={selectedCertification?.title || ''} onClose={() => setSelectedCertification(null)}>
        {selectedCertification ? (
          <div className="grid gap-2 text-muted-lux">
            <p>Issuer: {selectedCertification.issuer}</p>
            <p>Issue date: {selectedCertification.issueDate}</p>
            <p>Credential: {selectedCertification.credentialURL || 'Available on request'}</p>
          </div>
        ) : null}
      </Modal>

      {loading ? <div className="fixed inset-0 z-50 bg-[#0c0c0e]/70 backdrop-blur-sm" /> : null}
    </>
  );
}
