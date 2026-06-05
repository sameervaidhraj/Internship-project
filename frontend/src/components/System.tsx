import { AnchorHTMLAttributes, ButtonHTMLAttributes, ElementType, ReactNode } from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

export const SectionShell = ({
  id,
  title,
  eyebrow,
  backdrop,
  children
}: {
  id?: string;
  title: string;
  eyebrow?: string;
  backdrop?: string;
  children: ReactNode;
}) => (
  <section id={id} className="section-shell py-16 md:py-24">
    <motion.div
      initial={{ opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55 }}
      className="section-title-wrap mb-8 md:mb-12"
    >
      {backdrop ? <span className="section-backdrop" aria-hidden="true">{backdrop}</span> : null}
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h2 className="section-heading">{title}</h2>
    </motion.div>
    {children}
  </section>
);

export const GlassCard = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.48 }}
    className={clsx('editorial-card', className)}
  >
    {children}
  </motion.div>
);

export const Pill = ({ children, tone = 'gold' }: { children: ReactNode; tone?: 'gold' | 'teal' | 'ash' }) => (
  <span className={clsx('skill-pill', `skill-pill-${tone}`)}>
    <span className="skill-dot" />
    {children}
  </span>
);

type ButtonProps = (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>) & {
  className?: string;
  as?: 'button' | 'a';
  variant?: 'primary' | 'ghost' | 'quiet';
};

export const Button = ({ children, className = '', as = 'button', variant = 'quiet', ...props }: ButtonProps) => {
  const Component = as as ElementType;

  return (
    <Component {...props} className={clsx('btn-lux', `btn-lux-${variant}`, className)}>
      {children}
    </Component>
  );
};

export const Input = ({ className = '', ...props }: React.InputHTMLAttributes<HTMLInputElement> & { className?: string }) => (
  <input {...props} className={clsx('field-lux', className)} />
);

export const Textarea = ({ className = '', ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { className?: string }) => (
  <textarea {...props} className={clsx('field-lux min-h-[150px] resize-y', className)} />
);

export const SectionLink = ({ children, href }: { children: ReactNode; href: string }) => (
  <a href={href} className="link-chip">
    {children}
  </a>
);

export const Modal = ({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm" onClick={onClose} role="presentation">
      <div className="editorial-card max-h-[90vh] w-full max-w-3xl overflow-y-auto p-6 md:p-8" onClick={(event) => event.stopPropagation()}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <h3 className="font-display text-3xl text-cream">{title}</h3>
          <button className="modal-close" onClick={onClose} type="button">
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
