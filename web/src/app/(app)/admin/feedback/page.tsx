'use client';

import clsx from 'clsx';
import { ExternalLink, ImagePlus, MessageSquareQuote, Pencil, Plus, Trash2, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ErrorBox, PageHeader } from '@/components/admin/ui';
import { useLang } from '@/context/lang';
import { gql, uploadImage } from '@/lib/api';

type Fb = {
  id: string;
  projectName: string;
  projectUrl: string | null;
  imageUrl: string | null;
  message: string;
  ownerName: string;
  designation: string | null;
  published: boolean;
  sortOrder: number;
};

type Form = {
  id?: string;
  projectName: string;
  projectUrl: string;
  imageUrl: string;
  message: string;
  ownerName: string;
  designation: string;
  sortOrder: string;
  published: boolean;
};

const EMPTY: Form = {
  projectName: '',
  projectUrl: '',
  imageUrl: '',
  message: '',
  ownerName: '',
  designation: '',
  sortOrder: '0',
  published: true,
};

const SAVE = `mutation ($input: JSON!) { saasSaveFeedback(input: $input) }`;

const toForm = (f: Fb): Form => ({
  id: f.id,
  projectName: f.projectName,
  projectUrl: f.projectUrl || '',
  imageUrl: f.imageUrl || '',
  message: f.message,
  ownerName: f.ownerName,
  designation: f.designation || '',
  sortOrder: String(f.sortOrder ?? 0),
  published: f.published,
});

/** "example.com" likhleo cholbe: https:// nijei boshe jabe */
const normUrl = (v: string) => {
  const s = v.trim();
  if (!s) return '';
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
};

export default function FeedbackAdminPage() {
  const { lang } = useLang();
  const L = (bn: string, en: string) => (lang === 'bn' ? bn : en);

  const [items, setItems] = useState<Fb[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<Form | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    try {
      const d = await gql<{ saasFeedbacks: Fb[] }>(`query { saasFeedbacks }`);
      setItems(d.saasFeedbacks);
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

  const payload = (f: Form) => ({ ...f, projectUrl: normUrl(f.projectUrl), sortOrder: Number(f.sortOrder) || 0 });

  const save = async () => {
    if (!form) return;
    if (form.projectName.trim().length < 2) return toast.error(L('প্রজেক্টের নাম দিন', 'Enter the project name'));
    if (form.ownerName.trim().length < 2) return toast.error(L('মালিকের নাম দিন', 'Enter the owner name'));
    if (form.message.trim().length < 10) return toast.error(L('ফিডব্যাক আরেকটু বড় লিখুন', 'Feedback message is too short'));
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

  const togglePublish = async (it: Fb) => {
    try {
      await gql(SAVE, { input: payload({ ...toForm(it), published: !it.published }) });
      await load();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const remove = async (it: Fb) => {
    if (!window.confirm(L('এই ফিডব্যাক মুছে ফেলবেন?', 'Delete this feedback?'))) return;
    try {
      await gql(`mutation ($id: String!) { saasDeleteFeedback(id: $id) }`, { id: it.id });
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
      const url = await uploadImage(file);
      set('imageUrl', url);
    } catch (err: any) {
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <PageHeader title={L('ক্লায়েন্ট ফিডব্যাক', 'Client feedback')}>
        <button className="btn btn-primary btn-sm" onClick={() => setForm({ ...EMPTY })}>
          <Plus className="h-4 w-4" /> {L('নতুন ফিডব্যাক', 'Add feedback')}
        </button>
      </PageHeader>

      <p className="-mt-3 mb-6 max-w-2xl text-sm text-muted">
        {L(
          'এখানে যা যোগ করবেন তা ওয়েবসাইটের "Client feedback" সেকশনে দেখাবে। Hidden করলে ওয়েবসাইটে দেখাবে না।',
          'Whatever you add here appears in the Client feedback section of your website. Hidden items are not shown.',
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
            <MessageSquareQuote className="h-7 w-7" />
          </span>
          <h2 className="mt-4 font-display text-lg font-semibold">{L('এখনো কোনো ফিডব্যাক নেই', 'No feedback yet')}</h2>
          <p className="mt-1 max-w-sm text-sm text-muted">
            {L('আপনার ক্লায়েন্টের মতামত যোগ করুন। ওয়েবসাইটে সুন্দর কার্ড আকারে দেখাবে।', 'Add your first client testimonial. It will show on the website as a card.')}
          </p>
          <button className="btn btn-primary mt-5" onClick={() => setForm({ ...EMPTY })}>
            <Plus className="h-4 w-4" /> {L('প্রথম ফিডব্যাক যোগ করুন', 'Add first feedback')}
          </button>
        </div>
      )}

      {items && items.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((it) => (
            <article key={it.id} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background">
              <div className="relative grid aspect-[16/10] place-items-center bg-surface-2">
                {it.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.imageUrl} alt={it.projectName} className="h-full w-full object-cover" />
                ) : (
                  <span className="font-display text-4xl font-semibold text-muted/50">{it.projectName.charAt(0).toUpperCase()}</span>
                )}
                <span
                  className={clsx(
                    'badge absolute left-3 top-3',
                    it.published ? 'bg-primary/10 text-primary backdrop-blur' : 'bg-surface-2 text-muted',
                  )}
                >
                  {it.published ? L('প্রকাশিত', 'Published') : L('লুকানো', 'Hidden')}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-semibold leading-tight">{it.projectName}</h3>
                  {it.projectUrl && (
                    <a href={it.projectUrl} target="_blank" rel="noreferrer" className="shrink-0 text-primary" aria-label="Open project">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-muted">{it.message}</p>

                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-sm font-semibold">{it.ownerName}</p>
                  {it.designation && <p className="text-xs text-muted">{it.designation}</p>}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button className="btn btn-outline btn-sm" onClick={() => setForm(toForm(it))}>
                    <Pencil className="h-3.5 w-3.5" /> {L('এডিট', 'Edit')}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => togglePublish(it)}>
                    {it.published ? L('লুকান', 'Hide') : L('প্রকাশ করুন', 'Publish')}
                  </button>
                  <button className="btn btn-ghost btn-sm ml-auto text-danger" onClick={() => remove(it)} aria-label="Delete">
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
                {form.id ? L('ফিডব্যাক এডিট', 'Edit feedback') : L('নতুন ফিডব্যাক', 'New feedback')}
              </h2>
              <button className="btn btn-ghost h-9 w-9 !p-0" onClick={() => setForm(null)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* project image */}
            <div className="mt-5">
              <label className="label">{L('প্রজেক্টের ছবি', 'Project image')}</label>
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
                  <p className="w-full text-xs text-muted">{L('প্রজেক্টের স্ক্রিনশট বা লোগো দিন। 16:10 মাপ সবচেয়ে ভালো।', 'Use a project screenshot or logo. A 16:10 shape looks best.')}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">{L('প্রজেক্টের নাম *', 'Project name *')}</label>
                <input className="input" maxLength={120} value={form.projectName} onChange={(e) => set('projectName', e.target.value)} placeholder="e.g. Dream Cafe" />
              </div>
              <div>
                <label className="label">{L('প্রজেক্ট লিংক', 'Project link')}</label>
                <input className="input" value={form.projectUrl} onChange={(e) => set('projectUrl', e.target.value)} placeholder="https://example.com" />
              </div>
              <div>
                <label className="label">{L('মালিকের নাম *', 'Owner name *')}</label>
                <input className="input" maxLength={80} value={form.ownerName} onChange={(e) => set('ownerName', e.target.value)} placeholder="e.g. Rahim Uddin" />
              </div>
              <div>
                <label className="label">{L('পদবী', 'Designation')}</label>
                <input className="input" maxLength={120} value={form.designation} onChange={(e) => set('designation', e.target.value)} placeholder="e.g. Founder, Dream Cafe" />
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-end justify-between">
                <label className="label">{L('ফিডব্যাক মেসেজ *', 'Feedback message *')}</label>
                <span className="mb-1 text-xs text-muted">{form.message.length}/1200</span>
              </div>
              <textarea
                className="input min-h-[130px] resize-y"
                maxLength={1200}
                value={form.message}
                onChange={(e) => set('message', e.target.value)}
                placeholder={L('ক্লায়েন্ট কী বলেছেন...', 'What did the client say...')}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-end gap-5">
              <div className="w-32">
                <label className="label">{L('ক্রম', 'Display order')}</label>
                <input className="input" type="number" min={0} max={9999} value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} />
              </div>
              <label className="flex items-center gap-2 pb-2.5 text-sm">
                <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} />
                {L('ওয়েবসাইটে দেখান', 'Show on website')}
              </label>
              <p className="pb-2.5 text-xs text-muted">{L('ছোট সংখ্যা আগে দেখায়।', 'Smaller numbers show first.')}</p>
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