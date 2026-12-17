'use client';

import clsx from 'clsx';
import { Briefcase, ExternalLink, ImagePlus, Pencil, Plus, Star, Trash2, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ErrorBox, PageHeader } from '@/components/admin/ui';
import { useLang } from '@/context/lang';
import { gql, uploadImage } from '@/lib/api';

type P = {
  id: string;
  name: string;
  category: string;
  summary: string;
  imageUrl: string | null;
  liveUrl: string | null;
  techStack: string[];
  featured: boolean;
  published: boolean;
  sortOrder: number;
};

type Form = {
  id?: string;
  name: string;
  category: string;
  summary: string;
  imageUrl: string;
  liveUrl: string;
  tech: string;
  sortOrder: string;
  featured: boolean;
  published: boolean;
};

const CATS = [
  { v: 'saas', bn: 'SaaS প্রোডাক্ট', en: 'SaaS product' },
  { v: 'website', bn: 'ওয়েবসাইট', en: 'Website' },
  { v: 'mobile', bn: 'মোবাইল অ্যাপ', en: 'Mobile app' },
  { v: 'custom', bn: 'কাস্টম সফটওয়্যার', en: 'Custom software' },
];

const EMPTY: Form = {
  name: '',
  category: 'saas',
  summary: '',
  imageUrl: '',
  liveUrl: '',
  tech: '',
  sortOrder: '0',
  featured: false,
  published: true,
};

const SAVE = `mutation ($input: JSON!) { saasSaveProject(input: $input) }`;

const toForm = (p: P): Form => ({
  id: p.id,
  name: p.name,
  category: p.category,
  summary: p.summary,
  imageUrl: p.imageUrl || '',
  liveUrl: p.liveUrl || '',
  tech: (p.techStack || []).join(', '),
  sortOrder: String(p.sortOrder ?? 0),
  featured: p.featured,
  published: p.published,
});

const normUrl = (v: string) => {
  const s = v.trim();
  if (!s) return '';
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
};

export default function ProjectsAdminPage() {
  const { lang } = useLang();
  const L = (bn: string, en: string) => (lang === 'bn' ? bn : en);
  const catLabel = (v: string) => {
    const c = CATS.find((x) => x.v === v);
    return c ? L(c.bn, c.en) : v;
  };

  const [items, setItems] = useState<P[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<Form | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    try {
      const d = await gql<{ saasProjects: P[] }>(`query { saasProjects }`);
      setItems(d.saasProjects);
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!form) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setForm(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [form]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => (f ? { ...f, [k]: v } : f));

  const payload = (f: Form) => ({
    id: f.id,
    name: f.name,
    category: f.category,
    summary: f.summary,
    imageUrl: f.imageUrl,
    liveUrl: normUrl(f.liveUrl),
    techStack: f.tech,
    featured: f.featured,
    published: f.published,
    sortOrder: Number(f.sortOrder) || 0,
  });

  const save = async () => {
    if (!form) return;
    if (form.name.trim().length < 2) return toast.error(L('প্রজেক্টের নাম দিন', 'Enter the project name'));
    if (form.summary.trim().length < 10) return toast.error(L('বর্ণনা আরেকটু বড় লিখুন', 'Description is too short'));
    setSaving(true);
    try {
      await gql(SAVE, { input: payload(form) });
      toast.success(L('সেভ হয়েছে', 'Saved'));
      setForm(null);
      await load();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (p: P) => {
    try {
      await gql(SAVE, { input: payload({ ...toForm(p), published: !p.published }) });
      await load();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const remove = async (p: P) => {
    if (!window.confirm(L('এই প্রজেক্ট মুছে ফেলবেন?', 'Delete this project?'))) return;
    try {
      await gql(`mutation ($id: String!) { saasDeleteProject(id: $id) }`, { id: p.id });
      toast.success(L('মুছে ফেলা হয়েছে', 'Deleted'));
      await load();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const pickImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      set('imageUrl', await uploadImage(file));
    } catch (err: any) {
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <PageHeader title={L('প্রজেক্ট শোকেস', 'Project showcase')}>
        <button className="btn btn-primary btn-sm" onClick={() => setForm({ ...EMPTY })}>
          <Plus className="h-4 w-4" /> {L('নতুন প্রজেক্ট', 'Add project')}
        </button>
      </PageHeader>

      <p className="-mt-3 mb-6 max-w-2xl text-sm text-muted">
        {L(
          'এখানে যা যোগ করবেন তা ওয়েবসাইটের "Our work" সেকশনে দেখাবে। শুধু যেসব কাজ প্রকাশ করা নিরাপদ সেগুলো দিন।',
          'Projects added here appear in the Our work section of your website. Only add work that is safe to make public.',
        )}
      </p>

      <ErrorBox message={error} />

      {items === null && !error && (
        <div className="grid place-items-center py-20">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
        </div>
      )}

      {items && items.length === 0 && (
        <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-background px-6 py-16 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary-soft text-primary">
            <Briefcase className="h-7 w-7" />
          </span>
          <h2 className="mt-4 font-display text-lg font-semibold">{L('এখনো কোনো প্রজেক্ট নেই', 'No projects yet')}</h2>
          <p className="mt-1 max-w-sm text-sm text-muted">
            {L('আপনার সেরা ৩টি কাজ দিয়ে শুরু করুন। ওয়েবসাইটে ফিল্টারসহ দেখাবে।', 'Start with your best three projects. They will show on the website with category filters.')}
          </p>
          <button className="btn btn-primary mt-5" onClick={() => setForm({ ...EMPTY })}>
            <Plus className="h-4 w-4" /> {L('প্রথম প্রজেক্ট যোগ করুন', 'Add first project')}
          </button>
        </div>
      )}

      {items && items.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((p) => (
            <article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background">
              <div className="relative grid aspect-[16/10] place-items-center bg-surface-2">
                {p.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                ) : (
                  <span className="font-display text-4xl font-semibold text-muted/50">{p.name.charAt(0).toUpperCase()}</span>
                )}
                <div className="absolute left-3 top-3 flex gap-1.5">
                  <span className="badge bg-background/90 text-foreground backdrop-blur">{catLabel(p.category)}</span>
                  {p.featured && (
                    <span className="badge bg-signal text-white">
                      <Star className="h-3 w-3" /> {L('ফিচারড', 'Featured')}
                    </span>
                  )}
                </div>
                {!p.published && <span className="badge absolute right-3 top-3 bg-surface-2 text-muted">{L('লুকানো', 'Hidden')}</span>}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-semibold leading-tight">{p.name}</h3>
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="shrink-0 text-primary" aria-label="Open live">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>

                {p.techStack?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.techStack.slice(0, 5).map((t) => (
                      <span key={t} className="rounded-md bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
                  <button className="btn btn-outline btn-sm" onClick={() => setForm(toForm(p))}>
                    <Pencil className="h-3.5 w-3.5" /> {L('এডিট', 'Edit')}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => togglePublish(p)}>
                    {p.published ? L('লুকান', 'Hide') : L('প্রকাশ করুন', 'Publish')}
                  </button>
                  <button className="btn btn-ghost btn-sm ml-auto text-danger" onClick={() => remove(p)} aria-label="Delete">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* ------------------------------------------------ add / edit modal */}
      {form && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true">
          <button className="absolute inset-0 bg-black/50" aria-label="Close" onClick={() => setForm(null)} />
          <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-background p-5 shadow-2xl sm:rounded-2xl sm:p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">
                {form.id ? L('প্রজেক্ট এডিট', 'Edit project') : L('নতুন প্রজেক্ট', 'New project')}
              </h2>
              <button className="btn btn-ghost h-9 w-9 !p-0" onClick={() => setForm(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              <label className="label">{L('কভার ছবি', 'Cover image')}</label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="grid aspect-[16/10] w-full shrink-0 place-items-center overflow-hidden rounded-xl border border-dashed border-border bg-surface-2 sm:w-56">
                  {form.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={form.imageUrl} alt="Preview" className="h-full w-full object-cover" />
                  ) : (
                    <span className="flex flex-col items-center gap-1 text-xs text-muted">
                      <ImagePlus className="h-6 w-6" /> {L('ছবি নেই', 'No image')}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className={clsx('btn btn-outline btn-sm cursor-pointer', uploading && 'pointer-events-none opacity-60')}>
                    <ImagePlus className="h-4 w-4" />
                    {uploading ? L('আপলোড হচ্ছে...', 'Uploading...') : form.imageUrl ? L('ছবি বদলান', 'Change image') : L('ছবি আপলোড', 'Upload image')}
                    <input type="file" accept="image/*" className="hidden" onChange={pickImage} />
                  </label>
                  {form.imageUrl && (
                    <button type="button" className="btn btn-ghost btn-sm text-danger" onClick={() => set('imageUrl', '')}>
                      {L('সরান', 'Remove')}
                    </button>
                  )}
                  <p className="w-full text-xs text-muted">
                    {L('স্ক্রিনশটে ক্লায়েন্টের ব্যক্তিগত তথ্য (ফোন, অর্ডার) আছে কিনা দেখে নিন।', 'Make sure the screenshot shows no private customer data (phones, orders).')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">{L('প্রজেক্টের নাম *', 'Project name *')}</label>
                <input className="input" maxLength={120} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. School management system" />
              </div>
              <div>
                <label className="label">{L('ক্যাটাগরি *', 'Category *')}</label>
                <select className="input" value={form.category} onChange={(e) => set('category', e.target.value)}>
                  {CATS.map((c) => (
                    <option key={c.v} value={c.v}>
                      {L(c.bn, c.en)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">{L('টেক স্ট্যাক', 'Tech stack')}</label>
                <input className="input" value={form.tech} onChange={(e) => set('tech', e.target.value)} placeholder="Next.js, NestJS, PostgreSQL" />
                <p className="mt-1 text-xs text-muted">{L('কমা দিয়ে আলাদা করুন (সর্বোচ্চ ১০টি)', 'Separate with commas (max 10)')}</p>
              </div>
              <div>
                <label className="label">{L('লাইভ লিংক', 'Live link')}</label>
                <input className="input" value={form.liveUrl} onChange={(e) => set('liveUrl', e.target.value)} placeholder="https://example.com" />
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-end justify-between">
                <label className="label">{L('সংক্ষিপ্ত বর্ণনা *', 'Short description *')}</label>
                <span className="mb-1 text-xs text-muted">{form.summary.length}/400</span>
              </div>
              <textarea
                className="input min-h-[110px] resize-y"
                maxLength={400}
                value={form.summary}
                onChange={(e) => set('summary', e.target.value)}
                placeholder={L('কী সমস্যা সমাধান করেছে, ১-২ লাইনে...', 'What problem it solves, in one or two lines...')}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-end gap-5">
              <div className="w-32">
                <label className="label">{L('ক্রম', 'Display order')}</label>
                <input className="input" type="number" min={0} max={9999} value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} />
              </div>
              <label className="flex items-center gap-2 pb-2.5 text-sm">
                <input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} />
                {L('ফিচারড (বড় কার্ড)', 'Featured (big card)')}
              </label>
              <label className="flex items-center gap-2 pb-2.5 text-sm">
                <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} />
                {L('ওয়েবসাইটে দেখান', 'Show on website')}
              </label>
            </div>

            <div className="mt-7 flex justify-end gap-2">
              <button className="btn btn-ghost" onClick={() => setForm(null)}>
                {L('বাতিল', 'Cancel')}
              </button>
              <button className="btn btn-primary" onClick={save} disabled={saving || uploading}>
                {saving ? L('সেভ হচ্ছে...', 'Saving...') : L('সেভ করুন', 'Save')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}