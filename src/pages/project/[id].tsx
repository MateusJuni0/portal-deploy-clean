import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import Layout from '@/components/Layout';
import ImageUploader from '@/components/ui/ImageUploader';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Project {
  id: string;
  name: string;
  url?: string | null;
  status: 'online' | 'draft' | 'archived';
  thumbnail_url?: string | null;
  created_at: string;
  updated_at: string;
}

export default function ProjectEditor() {
  const router = useRouter();
  const { id } = router.query;
  const [activeTab, setActiveTab] = useState('content');
  const [saving, setSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const { register, handleSubmit, watch, reset, setValue } = useForm();
  const formValues = watch();

  useEffect(() => {
    if (!id || typeof id !== 'string') return;

    const fetchProject = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/projects/${id}`);
        if (res.status === 404) { setNotFound(true); return; }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const project: Project = json.data;
        reset({
          name: project.name,
          url: project.url ?? '',
          status: project.status,
          thumbnail_url: project.thumbnail_url ?? '',
          headline: 'Experiência Única',
          description: 'O melhor sabor.',
        });
      } catch {
        setNotFound(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProject();
  }, [id, reset]);

  const onSubmit = async (data: Record<string, unknown>) => {
    if (!id || typeof id !== 'string') return;
    setSaving(true);
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, url: data.url, status: data.status }),
      });
      if (!res.ok) throw new Error('Falha ao guardar');
    } catch {
      // silently fail - production would show toast
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex h-[calc(100vh-64px)] items-center justify-center">
          <motion.div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  if (notFound) {
    return (
      <Layout>
        <div className="flex h-[calc(100vh-64px)] items-center justify-center flex-col gap-4">
          <h1 className="text-2xl font-bold text-neutral-300">Projeto não encontrado</h1>
          <Link href="/dashboard">
            <span className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" /> Voltar ao Dashboard
            </span>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Head><title>Editor | {formValues.name}</title></Head>
      <div className="flex h-[calc(100vh-64px)] overflow-hidden">
        {/* Left Panel */}
        <div className="w-[35%] min-w-[400px] border-r border-neutral-800 bg-neutral-900/50 flex flex-col h-full">
          <div className="flex border-b border-neutral-800">
            {['content', 'images', 'seo'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-4 text-xs font-bold uppercase ${activeTab === tab ? 'bg-neutral-800 text-white' : 'text-neutral-500'}`}>{tab}</button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            <form id="editor-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {activeTab === 'content' && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-500 uppercase">Nome</label>
                    <input {...register('name')} className="w-full bg-neutral-950 border border-neutral-800 rounded p-3 text-sm text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-500 uppercase">Headline</label>
                    <textarea {...register('headline')} className="w-full bg-neutral-950 border border-neutral-800 rounded p-3 text-sm text-white" rows={2} />
                  </div>
                </>
              )}
              {activeTab === 'images' && (
                <ImageUploader label="Hero Image" defaultImage={formValues.thumbnail_url} onImageChange={(url: string) => setValue('thumbnail_url', url)} />
              )}
              {activeTab === 'seo' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-500 uppercase">URL do site</label>
                  <input {...register('url')} className="w-full bg-neutral-950 border border-neutral-800 rounded p-3 text-sm text-white" />
                </div>
              )}
            </form>
          </div>
          <div className="p-6 border-t border-neutral-800 bg-neutral-900">
            <button type="submit" form="editor-form" disabled={saving} className="w-full bg-white text-black font-bold py-3 rounded hover:bg-neutral-200 disabled:opacity-50">
              {saving ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </div>
        </div>
        {/* Right Preview */}
        <div className="w-[65%] bg-black flex items-center justify-center p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="w-full max-w-[1000px] aspect-video bg-white rounded-xl shadow-2xl border-[12px] border-neutral-900 overflow-hidden flex flex-col relative z-10">
            <div className="bg-neutral-100 h-8 border-b border-neutral-200 flex items-center px-4 gap-2">
              <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400"/><div className="w-3 h-3 rounded-full bg-yellow-400"/><div className="w-3 h-3 rounded-full bg-green-400"/></div>
            </div>
            <div className="flex-1 overflow-y-auto bg-white relative">
              <div className="h-[400px] relative">
                {formValues.thumbnail_url && <img src={formValues.thumbnail_url} className="w-full h-full object-cover" />}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-8 text-center">
                  <h1 className="text-5xl font-serif text-white">{formValues.name}</h1>
                </div>
              </div>
              <div className="p-12 text-center max-w-2xl mx-auto">
                <p className="text-xl text-neutral-600">{formValues.headline}</p>
                <p className="mt-4 text-neutral-500">{formValues.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
