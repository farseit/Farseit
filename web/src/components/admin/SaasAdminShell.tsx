'use client';
import { BrandLogo } from '@/components/BrandLogo';

import clsx from 'clsx';
import { Briefcase, CreditCard, Globe, LogOut, Menu, MessageSquareQuote, Store, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { LangToggle, ThemeToggle } from '@/components/Toggles';
import { useAuth } from '@/context/auth';
import { useLang } from '@/context/lang';

/** Platform super admin (role ADMIN) panel-er frame. Onno keu dhukte pare na */
export function SaasAdminShell({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const { lang } = useLang();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const L = (bn: string, en: string) => (lang === 'bn' ? bn : en);

  useEffect(() => {
    if (loading) return;
    if (!user) router.replace('/shop/start?mode=login');
    else if (user.role !== 'ADMIN') router.replace('/shop');
  }, [loading, user, router]);

  if (loading || !user || user.role !== 'ADMIN') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface">
        <span className="h-9 w-9 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
      </div>
    );
  }

  const doLogout = () => {
    logout();
    router.push('/shop/start?mode=login');
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/admin/saas" className="flex h-16 shrink-0 items-center gap-2.5 border-b border-border px-5">
        <BrandLogo className="h-10 w-auto" />
        <span className="rounded-md bg-primary-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
          {L('অ্যাডমিন', 'Admin')}
        </span>
      </Link>

      <nav className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4" aria-label="Main">
        <div>
          <p className="mb-1 px-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted/70">
            {L('প্ল্যাটফর্ম', 'Platform')}
          </p>
          <Suspense fallback={null}>
            <NavItems L={L} onNavigate={() => setOpen(false)} />
          </Suspense>
        </div>
      </nav>

      <div className="shrink-0 space-y-2 border-t border-border p-3">
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface p-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ink font-display text-sm font-semibold text-white">
            {(user.name || 'A').trim().charAt(0).toUpperCase()}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold leading-tight">{user.name}</span>
            <span className="mt-0.5 block font-mono text-[10px] font-medium uppercase tracking-wider text-primary">
              {L('সুপার অ্যাডমিন', 'Super admin')}
            </span>
          </span>
        </div>
        <button
          onClick={doLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          <LogOut className="h-[18px] w-[18px]" /> {L('লগআউট', 'Logout')}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface">
      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-border bg-background lg:block">{sidebar}</aside>

      {/* mobile drawer */}
      <div className={clsx('fixed inset-0 z-40 lg:hidden', open ? 'visible' : 'pointer-events-none invisible')} aria-hidden={!open}>
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={clsx('absolute inset-0 bg-black/40 transition-opacity', open ? 'opacity-100' : 'opacity-0')}
        />
        <aside
          className={clsx(
            'absolute inset-y-0 left-0 w-72 max-w-[85%] border-r border-border bg-background shadow-xl transition-transform duration-200',
            open ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="btn btn-ghost absolute right-2 top-3 h-9 w-9 !p-0"
          >
            <X className="h-5 w-5" />
          </button>
          {sidebar}
        </aside>
      </div>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <button onClick={() => setOpen(true)} className="btn btn-ghost -ml-2 h-10 w-10 !p-0 lg:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <span className="hidden text-sm font-semibold lg:block">{L('প্ল্যাটফর্ম ম্যানেজমেন্ট', 'Platform management')}</span>
            <div className="flex items-center gap-1">
              <Link href="/" className="btn btn-ghost btn-sm hidden sm:inline-flex">
                <Globe className="h-4 w-4" /> {L('ওয়েবসাইট', 'Website')}
              </Link>
              <LangToggle />
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

function NavItems({ L, onNavigate }: { L: (bn: string, en: string) => string; onNavigate: () => void }) {
  const sp = useSearchParams();
  const pathname = usePathname();
  const onSaas = pathname.startsWith('/admin/saas');
  const current = pathname.startsWith('/admin/projects')
    ? 'projects'
    : !onSaas
      ? 'feedback'
      : sp.get('tab') === 'payments'
        ? 'payments'
        : 'shops';

  const items = [
    { key: 'shops', href: '/admin/saas?tab=shops', icon: Store, label: L('শপ / সাইনআপ', 'Shops / signups') },
    { key: 'payments', href: '/admin/saas?tab=payments', icon: CreditCard, label: L('পেমেন্ট', 'Payments') },
    { key: 'projects', href: '/admin/projects', icon: Briefcase, label: L('প্রজেক্ট শোকেস', 'Project showcase') },
    { key: 'feedback', href: '/admin/feedback', icon: MessageSquareQuote, label: L('ক্লায়েন্ট ফিডব্যাক', 'Client feedback') },
  ];

  return (
    <ul className="space-y-0.5">
      {items.map((n) => {
        const active = current === n.key;
        return (
          <li key={n.key}>
            <Link
              href={n.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={clsx(
                'relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                active ? 'bg-primary-soft font-semibold text-primary' : 'font-medium text-muted hover:bg-surface-2 hover:text-foreground',
              )}
            >
              {active && <span className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-signal" />}
              <n.icon className="h-[18px] w-[18px] shrink-0" />
              <span className="flex-1 truncate">{n.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}