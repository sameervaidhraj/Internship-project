import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { api } from '../lib/api';
import { fallbackCertifications, fallbackProjects, fallbackTestimonials } from '../data/fallback';
import { Certification, Project, Testimonial } from '../types';
import { Button, GlassCard, Input, SectionShell, Textarea } from '../components/System';

const emptyProject: Project = { title: '', description: '', technologies: [], category: '', featured: false, githubLink: '', liveLink: '', image: '' };
const emptyCertification: Certification = { title: '', issuer: '', issueDate: '', certificateImage: '', credentialURL: '' };
const emptyTestimonial: Testimonial = { name: '', designation: '', company: '', feedback: '', image: '' };

export default function AdminPage() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [credentials, setCredentials] = useState({ email: 'admin@example.com', password: 'ChangeMe123!' });
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [certifications, setCertifications] = useState<Certification[]>(fallbackCertifications);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(fallbackTestimonials);
  const [messages, setMessages] = useState<any[]>([]);
  const [projectForm, setProjectForm] = useState<Project>(emptyProject);
  const [certForm, setCertForm] = useState<Certification>(emptyCertification);
  const [testimonialForm, setTestimonialForm] = useState<Testimonial>(emptyTestimonial);
  const [editingProjectId, setEditingProjectId] = useState('');

  useEffect(() => {
    if (!token) return;
    localStorage.setItem('adminToken', token);
    api.getProjects('?limit=100').then((result) => setProjects(result.projects)).catch(() => setProjects(fallbackProjects));
    api.getCertifications().then(setCertifications).catch(() => setCertifications(fallbackCertifications));
    api.getTestimonials().then(setTestimonials).catch(() => setTestimonials(fallbackTestimonials));
    api.getContacts(token).then(setMessages).catch(() => setMessages([]));
  }, [token]);

  const login = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const response = await api.login(credentials);
      setToken(response.token);
      toast.success('Admin login successful');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed');
    }
  };

  const saveProject = async () => {
    try {
      const payload = {
        ...projectForm,
        technologies: typeof projectForm.technologies === 'string' ? (projectForm.technologies as unknown as string).split(',').map((item) => item.trim()).filter(Boolean) : projectForm.technologies
      };
      if (editingProjectId) {
        await api.updateProject(token, editingProjectId, payload);
        toast.success('Project updated');
      } else {
        await api.createProject(token, payload);
        toast.success('Project added');
      }
      setEditingProjectId('');
      setProjectForm(emptyProject);
      const result = await api.getProjects('?limit=100');
      setProjects(result.projects);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save project');
    }
  };

  const saveCertification = async () => {
    try {
      await api.createCertification(token, certForm);
      setCertForm(emptyCertification);
      toast.success('Certification added');
      setCertifications((await api.getCertifications()).slice());
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save certification');
    }
  };

  const saveTestimonial = async () => {
    try {
      await api.createTestimonial(token, testimonialForm);
      setTestimonialForm(emptyTestimonial);
      toast.success('Testimonial added');
      setTestimonials((await api.getTestimonials()).slice());
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save testimonial');
    }
  };

  if (!token) {
    return (
      <div className="container-shell flex min-h-screen items-center justify-center py-16">
        <Helmet>
          <title>Admin Login | Sameer Portfolio</title>
        </Helmet>
        <GlassCard className="w-full max-w-md">
          <h1 className="text-3xl font-black">Admin Login</h1>
          <form className="mt-6 grid gap-4" onSubmit={login}>
            <Input value={credentials.email} onChange={(event) => setCredentials({ ...credentials, email: event.target.value })} type="email" placeholder="Email" />
            <Input value={credentials.password} onChange={(event) => setCredentials({ ...credentials, password: event.target.value })} type="password" placeholder="Password" />
            <Button className="bg-sky-500 text-white" type="submit">Login</Button>
          </form>
          <p className="mt-4 text-sm text-slate-400">Default credentials come from backend/.env.example and should be changed before deployment.</p>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="container-shell pb-24 pt-8">
      <Helmet>
        <title>Admin Dashboard | Sameer Portfolio</title>
      </Helmet>
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-4xl font-black">Admin Dashboard</h1>
        <Button className="border border-white/10 bg-white/5 text-white" onClick={() => { localStorage.removeItem('adminToken'); setToken(''); }}>
          Logout
        </Button>
      </div>

      <SectionShell title="Manage Projects" eyebrow="CRUD">
        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <GlassCard>
            <div className="grid gap-3">
              <Input placeholder="Title" value={projectForm.title} onChange={(event) => setProjectForm({ ...projectForm, title: event.target.value })} />
              <Textarea placeholder="Description" value={projectForm.description} onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })} />
              <Input placeholder="Technologies comma separated" value={Array.isArray(projectForm.technologies) ? projectForm.technologies.join(', ') : ''} onChange={(event) => setProjectForm({ ...projectForm, technologies: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) })} />
              <Input placeholder="Category" value={projectForm.category || ''} onChange={(event) => setProjectForm({ ...projectForm, category: event.target.value })} />
              <div className="grid gap-3 md:grid-cols-2">
                <Input placeholder="GitHub URL" value={projectForm.githubLink || ''} onChange={(event) => setProjectForm({ ...projectForm, githubLink: event.target.value })} />
                <Input placeholder="Live URL" value={projectForm.liveLink || ''} onChange={(event) => setProjectForm({ ...projectForm, liveLink: event.target.value })} />
              </div>
              <Button className="bg-sky-500 text-white" type="button" onClick={saveProject}>{editingProjectId ? 'Update' : 'Add'} Project</Button>
            </div>
          </GlassCard>
          <GlassCard>
            <div className="grid gap-4">
              {projects.map((project) => (
                <div key={project.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{project.title}</h3>
                      <p className="text-sm text-slate-400">{project.category}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-sm text-sky-300" type="button" onClick={() => { setProjectForm(project); setEditingProjectId(project._id || project.title); }}>Edit</button>
                      <button className="text-sm text-rose-300" type="button" onClick={async () => { if (project._id) { await api.deleteProject(token, project._id); setProjects((await api.getProjects('?limit=100')).projects); } }}>Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </SectionShell>

      <div className="grid gap-6 xl:grid-cols-3">
        <SectionShell title="Manage Certifications" eyebrow="Database">
          <GlassCard>
            <div className="grid gap-3">
              <Input placeholder="Title" value={certForm.title} onChange={(event) => setCertForm({ ...certForm, title: event.target.value })} />
              <Input placeholder="Issuer" value={certForm.issuer} onChange={(event) => setCertForm({ ...certForm, issuer: event.target.value })} />
              <Input placeholder="Issue Date" value={certForm.issueDate} onChange={(event) => setCertForm({ ...certForm, issueDate: event.target.value })} />
              <Button className="bg-cyan-500 text-slate-950" type="button" onClick={saveCertification}>Add Certification</Button>
            </div>
            <div className="mt-5 space-y-3">
              {certifications.map((certification) => <div key={certification.title} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm">{certification.title}</div>)}
            </div>
          </GlassCard>
        </SectionShell>

        <SectionShell title="Manage Testimonials" eyebrow="Feedback">
          <GlassCard>
            <div className="grid gap-3">
              <Input placeholder="Name" value={testimonialForm.name} onChange={(event) => setTestimonialForm({ ...testimonialForm, name: event.target.value })} />
              <Input placeholder="Designation" value={testimonialForm.designation || ''} onChange={(event) => setTestimonialForm({ ...testimonialForm, designation: event.target.value })} />
              <Input placeholder="Company" value={testimonialForm.company || ''} onChange={(event) => setTestimonialForm({ ...testimonialForm, company: event.target.value })} />
              <Textarea placeholder="Feedback" value={testimonialForm.feedback} onChange={(event) => setTestimonialForm({ ...testimonialForm, feedback: event.target.value })} />
              <Button className="bg-cyan-500 text-slate-950" type="button" onClick={saveTestimonial}>Add Testimonial</Button>
            </div>
            <div className="mt-5 space-y-3">
              {testimonials.map((testimonial) => <div key={testimonial.name} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm">{testimonial.name}</div>)}
            </div>
          </GlassCard>
        </SectionShell>

        <SectionShell title="Contact Messages" eyebrow="Inbox">
          <GlassCard>
            <div className="space-y-4">
              {messages.length ? messages.map((message) => (
                <div key={message._id || message.email} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
                  <h3 className="font-semibold">{message.subject}</h3>
                  <p className="text-slate-400">{message.name} · {message.email}</p>
                  <p className="mt-2 text-slate-300">{message.message}</p>
                </div>
              )) : <p className="text-sm text-slate-400">No messages yet.</p>}
            </div>
          </GlassCard>
        </SectionShell>
      </div>
    </div>
  );
}
