'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { featuredProjects } from '@/data/portfolio';
import type { Project } from '@/data/portfolio';
import { ProjectVisual } from './ProjectVisual';

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!project || !dialog) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [project]);
  return (
    <dialog ref={ref} className="project-dialog" aria-labelledby="project-title" onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === e.currentTarget) { const box = e.currentTarget.getBoundingClientRect(); if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) onClose(); } }}>
      {project && <>
        <div className="dialog-bar"><span>{project.organization} · {project.kind}</span><button className="icon-button" onClick={onClose} aria-label="Close project details" autoFocus><X size={20} /></button></div>
        <div className="dialog-content">
          <h2 id="project-title">{project.title}</h2>
          {project.status && <span className="status-tag">{project.status}</span>}
          <p className="dialog-intro">{project.description}</p>
          {project.video && <figure className="project-video">
            <video controls playsInline preload="none" poster={project.video.still} src={project.video.src} aria-label={project.video.label} />
            <figcaption>{project.video.caption}</figcaption>
          </figure>}
          {/* Featured projects already show their diagram on the page. */}
          {!featuredProjects.includes(project) && <ProjectVisual project={project} />}
          <h3>The problem</h3><p>{project.problem}</p>
          <h3>What I did</h3><ul className="contribution-list">{project.contributions.map(c => <li key={c}>{c}</li>)}</ul>
          <h3>How it works</h3>
          <ol className="architecture-flow">{project.architecture.map(step => <li key={step.title}><strong>{step.title}</strong><p>{step.detail}</p></li>)}</ol>
          <h3>Limitations</h3><p>{project.limitations}</p>
          <div className="stack-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
          {(project.repository || project.demo) && <div className="dialog-links">{project.repository && <a className="text-link" href={project.repository} target="_blank" rel="noopener noreferrer">View code <ArrowUpRight size={16} /></a>}{project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">Open live site <ArrowUpRight size={16} /></a>}</div>}
        </div>
      </>}
    </dialog>
  );
}
