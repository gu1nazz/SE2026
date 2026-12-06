import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  intro: string;
  children?: ReactNode;
}

export function PageHeader({ title, intro, children }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-primary-50 via-primary-50/50 to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-primary-200/50 to-accent-100/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-56 w-56 rounded-full bg-gradient-to-br from-accent-100/40 to-accent-100/30 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="hero-item text-4xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl">
          {title}
        </h1>
        <p
          className="hero-item mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
          style={{ animationDelay: '100ms' }}
        >
          {intro}
        </p>
        {children}
      </div>
    </div>
  );
}
