import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { PlusCircle } from 'lucide-react';

interface Project {
  id: string;
  name: string;
  url?: string | null;
  status: 'online' | 'draft' | 'archived';
  thumbnail_url?: string | null;
  created_at: string;
  updated_at: string;
}

const statusColors: Record<Project['status'], string> = {
  online: 'bg-green-500',
  draft: 'bg-yellow-500',
  archived: 'bg-neutral-500',
};

const SkeletonCard = () => (
  <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden animate-pulse">
    <div className="aspect-video bg-neutral-800" />
    <div className="p-6 space-y-3">
      <div className="h-5 bg-neutral-800 rounded w-3/4" />
      <div className="h-4 bg-neutral-800 rounded w-1/2" />
    </div>
  </div>
);

export default function Dashboard() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/projects');
        if (!res.ok) throw new Error(`HTTP ${res.status}: Falha ao carregar projetos`);
        const json = await res.json();
        setProjects(json.data ?? []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Erro inesperado.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <Layout>
      <Head><title>Dashboard | Portal CM</title></Head>
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2 text-white">Meus Sites</h1>
            <p className="text-neutral-400">Gerencie o conteúdo digital.</p>
          </div>
          <Link href="/project/new">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500 hover:bg-teal-400 text-[#020205] font-bold text-sm rounded-xl transition-colors">
              <PlusCircle className="w-4 h-4" /> Novo Site
            </span>
          </Link>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SkeletonCard /><SkeletonCard /><SkeletonCard />
          </div>
        )}

        {!isLoading && error && (
          <div className="text-center py-16 border border-red-500/30 rounded-xl bg-red-900/10">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {!isLoading && !error && projects.length === 0 && (
          <div className="text-center py-20 border-2 border-dashed border-neutral-800 rounded-xl">
            <h2 className="text-xl font-semibold text-neutral-300 mb-2">Nenhum projeto ainda.</h2>
            <p className="text-neutral-500 mb-6">Cria o teu primeiro site agora.</p>
            <Link href="/project/new">
              <span className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 text-[#020205] font-bold rounded-xl hover:bg-teal-400 transition-colors">
                <PlusCircle className="w-5 h-5" /> Criar Primeiro Site
              </span>
            </Link>
          </div>
        )}

        {!isLoading && !error && projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -5 }}
                onClick={() => router.push(`/project/${project.id}`)}
                className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden cursor-pointer hover:border-neutral-600 transition-all"
              >
                <div className="aspect-video relative bg-neutral-800">
                  {project.thumbnail_url ? (
                    <img src={project.thumbnail_url} alt={project.name} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-600 text-sm">Sem pré-visualização</div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-lg text-white">{project.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full text-black font-semibold ${statusColors[project.status]}`}>{project.status}</span>
                  </div>
                  <p className="text-sm text-neutral-500">{project.url ?? 'URL não definido'}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
