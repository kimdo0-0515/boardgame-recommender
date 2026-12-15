import type { ReactNode } from 'react';

export default function EmptyState({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return <section className="rounded-3xl border border-dashed border-violet-200 bg-violet-50/40 px-5 py-12 text-center">
    <div aria-hidden="true" className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-primary-light text-xl font-bold text-primary-dark">?</div>
    <h2 className="text-xl font-bold">{title}</h2>
    <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
    {children && <div className="mt-5 flex flex-wrap justify-center gap-2">{children}</div>}
  </section>;
}
