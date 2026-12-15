import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'quiet' };

export default function Button({ variant = 'primary', className = '', type = 'button', ...rest }: Props) {
  const styles = {
    primary: 'bg-primary-dark text-white hover:bg-violet-800',
    secondary: 'border border-line bg-white text-ink hover:border-violet-400 hover:bg-violet-50',
    quiet: 'text-muted hover:bg-surface hover:text-primary-dark',
  };
  return <button type={type} className={'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:border-transparent disabled:bg-slate-100 disabled:text-slate-400 ' + styles[variant] + ' ' + className} {...rest} />;
}
