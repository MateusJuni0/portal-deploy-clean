# NEXUS — Fase B: Frontend Wiring portal-cm-v2

## Contexto
VALKYRIE criou o backend Supabase. Agora precisas de gerar 4 ficheiros completos para ligar o frontend ao backend real.

**Stack:** Next.js 14 (pages router), React 18, TypeScript strict, Tailwind CSS, Framer Motion, @supabase/ssr
**Supabase helper:** `import { createSupabaseBrowserClient } from '@/lib/supabase'` → retorna cliente browser

## FICHEIRO 1: src/pages/index.tsx
Estado actual: handleLogin é mock que só faz `router.push('/dashboard')`

GERA o ficheiro completo com:
- Importar `createSupabaseBrowserClient` de `@/lib/supabase`
- Adicionar estados: `[isLoading, setIsLoading]`, `[error, setError]`, `[sent, setSent]`
- handleLogin: chamar `supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin + '/dashboard' } })`
- Se sucesso: `setSent(true)`
- Se erro: `setError(error.message)`
- Quando `sent === true`: mostrar mensagem "Verifica o teu email" com estilo dark (manter visuais)
- Quando `isLoading`: desabilitar botão e mostrar spinner no lugar do texto
- MANTER todos os visuais: fundo estelar, Dante SVG animado, círculo de energia, glass-card, cores #020205/#00ffc8
- Sem any, sem console.log em produção

## FICHEIRO 2: src/pages/dashboard.tsx
Estado actual: usa `import { mockProjects } from '@/lib/mockData'` — REMOVER

GERA o ficheiro completo com:
- Remover import mockData completamente
- Tipos: `interface Project { id: string; name: string; url?: string | null; status: 'online' | 'draft' | 'archived'; thumbnail_url?: string | null; created_at: string; updated_at: string; }`
- Estados: `[projects, setProjects] = useState<Project[]>([])`, `[isLoading, setIsLoading] = useState(true)`, `[error, setError] = useState<string | null>(null)`
- useEffect: fetch('/api/projects') com error handling
- Loading state: 3 skeleton cards com `animate-pulse bg-neutral-800` (aspect-video + p-6)
- Error state: mensagem de erro em vermelho
- Empty state: "Nenhum projeto ainda" com CTA
- MANTER visuais: bg-neutral-900/800, border-neutral-800, grid responsivo, hover effects
- onClick de cada card: `router.push('/project/' + project.id)`

## FICHEIRO 3: src/pages/project/[id].tsx
Estado actual: usa `mockProjects.find(p => p.id === id)`

GERA o ficheiro completo com:
- Remover import mockData
- Tipos: usar interface Project acima
- useEffect: substituir mockProjects.find por fetch('/api/projects/' + id) com error handling
- Loading state: skeleton do editor
- 404 state: "Projeto não encontrado" com back button
- onSubmit: fetch('/api/projects/' + id, { method: 'PUT', body: JSON.stringify(formValues) }) com error handling e sucesso toast
- MANTER todos os visuais existentes (tabs content/images/seo, split panel layout, form inputs, preview)

## FICHEIRO 4: src/pages/agents/factory.tsx
Estado actual: tem erros TypeScript — variáveis de estado não declaradas

GERA o ficheiro completo com:
- Manter TODA a lógica existente (getAllAgents, getAgentDetails, spawnAgent, CATEGORY_ICONS, selectedAgent, etc.)
- Adicionar estados em falta: `[isCreating, setIsCreating] = useState(false)`, `[name, setName] = useState('')`, `[role, setRole] = useState('')`, `[personality, setPersonality] = useState('')`, `[selectedSkills, setSelectedSkills] = useState<string[]>([])`
- Adicionar `import { Plus } from 'lucide-react'` (já tem outros imports de lucide)
- Adicionar `const SKILL_OPTIONS = ['debugging', 'code-analysis', 'frontend', 'backend', 'security', 'devops', 'design', 'automation']`
- Adicionar `const toggleSkill = (skill: string) => setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill])`
- Adicionar `const handleCreateAgent = async () => { setIsCreating(false) }` (stub funcional)
- Fixar status type: cast `agentsWithStatus` com `as AgentDetail[]` ou tipo explícito
- Sem erros TypeScript strict

## REGRAS ABSOLUTAS
- Código TypeScript 100% sem erros
- Sem any explícito
- Error handling em todos os fetches
- Manter dark theme exacto (#020205, neutros 800/900, teal #00ffc8)
- Manter todas as animações Framer Motion existentes
- Gera CADA ficheiro COMPLETO (não resumido, não com "... restante igual")
