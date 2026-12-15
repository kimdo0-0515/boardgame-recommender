import type { ReactNode } from 'react';

export function Brand() {
  return <div className="inline-flex items-center gap-2 text-sm font-bold tracking-tight text-primary-dark">
    <span className="grid size-7 place-items-center rounded-lg bg-primary-light" aria-hidden="true">
      <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><rect x="2" y="2" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="6" cy="6" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="14" cy="14" r="1.6"/></svg>
    </span>
    오늘의 보드게임
  </div>;
}

export default function Layout({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className="min-h-dvh bg-white">
    <div className="mx-auto flex min-h-dvh w-full max-w-[800px] flex-col px-4 sm:max-w-[640px] sm:px-6 lg:max-w-[800px] lg:px-8">
      <header className="flex min-h-18 items-center border-b border-line/70"><Brand /></header>
      <main id="main" className={'flex-1 py-8 sm:py-12 ' + className}>{children}</main>
      <footer className="border-t border-line/70 py-5 text-center text-xs text-muted">취향에 맞는 재미를 발견해 보세요.</footer>
    </div>
  </div>;
}
