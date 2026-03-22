Com certeza. Aqui estão os 4 ficheiros completos, implementados em TypeScript de acordo com as especificações do brief.

---

### FICHEIRO 1: `src/pages/index.tsx`

```typescript
import { useState, FormEvent } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { createSupabaseBrowserClient } from '@/lib/supabase';
import { Loader2 } from 'lucide-react';

// Componente para o fundo estrelado (mantido para integridade visual)
const Stars = () => (
  <div className="absolute inset-0 pointer-events-none">
    <div id="stars" className="absolute inset-0" />
    <div id="stars2" className="absolute inset-0" />
    <div id="stars3" className="absolute inset-0" />
  </div>
);

// Componente para o SVG animado de Dante (mantido para integridade visual)
const DanteSVG = () => (
  <motion.svg
    width="150"
    height="150"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#00ffc8]"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
  >
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </motion.svg>
);

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  // Instancia o cliente Supabase do lado do browser
  const supabase = createSupabaseBrowserClient();

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSent(false);
    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          // Redireciona para o dashboard após o login bem-sucedido
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) {
        throw error;
      }
      
      setSent(true);

    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Ocorreu um erro desconhecido.';
      setError(`Falha no login: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full bg-[#020205] text-neutral-200 flex items-center justify-center overflow-hidden relative">
      <Stars />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md p-8 space-y-8 rounded-xl glass-card"
      >
        <div className="relative w-48 h-48 mx-auto">
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-[#00ffc8] opacity-20"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <DanteSVG />
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">NEXUS</h1>
          <p className="text-neutral-400 mt-2">Acede à tua consola de gestão.</p>
        </div>

        {sent ? (
          <div className="text-center bg-green-900/50 border border-green-500/50 text-green-300 p-4 rounded-lg">
            <h3 className="font-semibold">Verifica o teu email</h3>
            <p className="text-sm">Enviámos um link mágico para o teu endereço de email. Clica nele para aceder.</p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-neutral-800/50 border border-neutral-700 rounded-md placeholder-neutral-500 text-white focus:outline-none focus:ring-2 focus:ring-[#00ffc8]"
                placeholder="O teu endereço de email"
              />
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-[#020205] bg-[#00ffc8] hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00ffc8] focus:ring-offset-[#020205] disabled:bg-neutral-600 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Entrar com Link Mágico'}
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </main>
  );
}
```

---

### FICHEIRO 2: `src/pages/dashboard.tsx`

```typescript
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';

// Tipagem para os projetos
interface Project {
  id: string;
  name: string;
  url?: string | null;
  status: 'online' | 'draft' | 'archived';
  thumbnail_url?: string | null;
  created_at: string;
  updated_at: string;
}

// Componente para o skeleton de um card
const SkeletonCard = () => (
  <div className="bg-neutral-800 rounded-lg p-6 animate-pulse aspect-video">
    <div className="h-6 bg-neutral-700 rounded w-3/4 mb-4"></div>
    <div className="h-4 bg-neutral-700 rounded w-1/2"></div>
  </div>
);

// Componente para o card de um projeto
const ProjectCard = ({ project }: { project: Project }) => {
  const router = useRouter();
  const statusColors = {
    online: 'bg-green-500',
    draft: 'bg-yellow-500',
    archived: 'bg-neutral-500',
  };

  return (
    <div
      onClick={() => router.push(`/project/${project.id}`)}
      className="bg-neutral-800 rounded-lg overflow-hidden border border-neutral-800 hover:border-[#00ffc8] transition-all duration-300 cursor-pointer group"
    >
      <div className="aspect-video bg-neutral-900 flex items-center justify-center">
        {project.thumbnail_url ? (
          <img src={project.thumbnail_url} alt={project.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-neutral-500">Sem pré-visualização</span>
        )}
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-white group-hover:text-[#00ffc8] transition-colors">{project.name}</h3>
          <div className="flex items-center space-x-2">
            <span className={`text-xs capitalize text-black px-2 py-0.5 rounded-full ${statusColors[project.status]}`}>
              {project.status}
            </span>
          </div>
        </div>
        <p className="text-sm text-neutral-400 mt-1 truncate">{project.url || 'URL não definido'}</p>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) {
          throw new Error('Não foi possível carregar os projetos.');
        }
        const data: Project[] = await response.json();
        setProjects(data);
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Ocorreu um erro inesperado.';
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <>
      <Head>
        <title>Dashboard - NEXUS</title>
      </Head>
      <main className="min-h-screen bg-neutral-900 text-white p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Os teus Projetos</h1>
            <Link href="/project/new">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#00ffc8] text-[#020205] font-semibold rounded-md hover:bg-opacity-90 transition-colors">
                <PlusCircle size={18} />
                Novo Projeto
              </span>
            </Link>
          </div>

          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          )}

          {error && (
            <div className="text-center py-10 bg-red-900/20 border border-red-500/50 rounded-lg">
              <p className="text-red-400">Erro: {error}</p>
            </div>
          )}

          {!isLoading && !error && projects.length === 0 && (
            <div className="text-center py-20 border-2 border-dashed border-neutral-800 rounded-lg">
              <h2 className="text-xl font-semibold text-neutral-300">Nenhum projeto ainda.</h2>
              <p className="text-neutral-500 mt-2">Vamos começar por criar o teu primeiro projeto.</p>
              <Link href="/project/new">
                <span className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#00ffc8] text-[#020205] font-semibold rounded-md hover:bg-opacity-90 transition-colors">
                  <PlusCircle size={20} />
                  Criar Primeiro Projeto
                </span>
              </Link>
            </div>
          )}

          {!isLoading && !error && projects.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
```

---

### FICHEIRO 3: `src/pages/project/[id].tsx`

```typescript
import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

// Reutilizando a mesma interface do dashboard
interface Project {
  id: string;
  name: string;
  url?: string | null;
  status: 'online' | 'draft' | 'archived';
  thumbnail_url?: string | null;
  created_at: string;
  updated_at: string;
  // Assumindo que existem mais campos para o formulário
  seo_title?: string | null;
  seo_description?: string | null;
}

// Componente para o skeleton do editor
const EditorSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-10 bg-neutral-800 rounded w-1/4 mb-8"></div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="h-12 bg-neutral-800 rounded w-full"></div>
        <div className="h-24 bg-neutral-800 rounded w-full"></div>
        <div className="h-12 bg-neutral-800 rounded w-full"></div>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <div className="h-48 bg-neutral-800 rounded"></div>
        <div className="h-10 bg-neutral-800 rounded w-full"></div>
      </div>
    </div>
  </div>
);

export default function ProjectEditorPage() {
  const router = useRouter();
  const { id } = router.query;

  const [project, setProject] = useState<Project | null>(null);
  const [formValues, setFormValues] = useState<Partial<Project>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!id || id === 'new') {
      setIsLoading(false);
      // Lógica para um novo projeto pode ser adicionada aqui
      return;
    }

    const fetchProject = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/projects/${id}`);
        if (response.status === 404) {
          setProject(null); // Explicitamente define como não encontrado
          throw new Error('Projeto não encontrado');
        }
        if (!response.ok) {
          throw new Error('Falha ao carregar o projeto.');
        }
        const data: Project = await response.json();
        setProject(data);
        setFormValues(data);
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Ocorreu um erro inesperado.';
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!id) return;

    setIsSaving(true);
    setSaveSuccess(null);
    setError(null);

    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues),
      });

      if (!response.ok) {
        throw new Error('Não foi possível guardar as alterações.');
      }

      const updatedProject = await response.json();
      setProject(updatedProject);
      setFormValues(updatedProject);
      setSaveSuccess('Projeto guardado com sucesso!');
      setTimeout(() => setSaveSuccess(null), 3000); // Toast simulado

    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Ocorreu um erro inesperado.';
      setError(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-neutral-900 text-white p-8">
        <div className="max-w-7xl mx-auto">
          <EditorSkeleton />
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-neutral-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-300">404 - Projeto não encontrado</h1>
          <p className="text-neutral-500 mt-2">O projeto que procuras não existe ou foi movido.</p>
          <Link href="/dashboard">
            <span className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-neutral-800 text-white font-semibold rounded-md hover:bg-neutral-700 transition-colors">
              <ArrowLeft size={18} />
              Voltar ao Dashboard
            </span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <Head>
        <title>Editando: {project.name} - NEXUS</title>
      </Head>
      <main className="min-h-screen bg-neutral-900 text-white p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/dashboard">
            <span className="inline-flex items-center gap-2 text-neutral-400 hover:text-[#00ffc8] mb-6">
              <ArrowLeft size={18} />
              Voltar aos projetos
            </span>
          </Link>
          
          <form onSubmit={handleSubmit}>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold">{formValues.name}</h1>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#00ffc8] text-[#020205] font-semibold rounded-md hover:bg-opacity-90 transition-colors disabled:bg-neutral-600"
              >
                <Save size={18} />
                {isSaving ? 'A guardar...' : 'Guardar'}
              </button>
            </div>

            {/* Simulação do layout de tabs e painéis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-neutral-800/50 p-6 rounded-lg border border-neutral-800 space-y-6">
                {/* Aba de Conteúdo */}
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-[#00ffc8]">Conteúdo Principal</h2>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-1">Nome do Projeto</label>
                      <input type="text" name="name" id="name" value={formValues.name || ''} onChange={handleInputChange} className="w-full bg-neutral-900 border border-neutral-700 rounded-md p-2 focus:ring-[#00ffc8] focus:border-[#00ffc8]" />
                    </div>
                    <div>
                      <label htmlFor="url" className="block text-sm font-medium text-neutral-300 mb-1">URL</label>
                      <input type="text" name="url" id="url" value={formValues.url || ''} onChange={handleInputChange} className="w-full bg-neutral-900 border border-neutral-700 rounded-md p-2 focus:ring-[#00ffc8] focus:border-[#00ffc8]" />
                    </div>
                  </div>
                </div>
                {/* Aba de SEO */}
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-[#00ffc8]">SEO</h2>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="seo_title" className="block text-sm font-medium text-neutral-300 mb-1">Título SEO</label>
                      <input type="text" name="seo_title" id="seo_title" value={formValues.seo_title || ''} onChange={handleInputChange} className="w-full bg-neutral-900 border border-neutral-700 rounded-md p-2 focus:ring-[#00ffc8] focus:border-[#00ffc8]" />
                    </div>
                    <div>
                      <label htmlFor="seo_description" className="block text-sm font-medium text-neutral-300 mb-1">Descrição SEO</label>
                      <textarea name="seo_description" id="seo_description" value={formValues.seo_description || ''} onChange={handleInputChange} rows={3} className="w-full bg-neutral-900 border border-neutral-700 rounded-md p-2 focus:ring-[#00ffc8] focus:border-[#00ffc8]"></textarea>
                    </div>
                  </div>
                </div>
              </div>

              {/* Painel lateral de pré-visualização e estado */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-neutral-800/50 p-6 rounded-lg border border-neutral-800">
                  <h2 className="text-lg font-semibold mb-4">Estado</h2>
                  <select name="status" id="status" value={formValues.status || 'draft'} onChange={handleInputChange} className="w-full bg-neutral-900 border border-