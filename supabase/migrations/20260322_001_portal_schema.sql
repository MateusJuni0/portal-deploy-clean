-- portal-cm-v2: Schema Inicial e Políticas RLS

-- Habilitar a extensão pgcrypto para gen_random_uuid() se não estiver habilitada
CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA "public";

-- 1. Tabela de Utilizadores (users)
-- Armazena informações do utilizador, sincronizadas com supabase.auth.users
CREATE TABLE IF NOT EXISTS public.users (
    id uuid PRIMARY KEY NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    email text UNIQUE NOT NULL,
    name text,
    avatar_url text,
    plan text DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'enterprise')),
    onboarding_complete boolean DEFAULT false,
    created_at timestamptz DEFAULT now() NOT NULL
);

-- Comentários para a tabela users
COMMENT ON TABLE public.users IS 'Perfis de utilizador e dados da aplicação.';
COMMENT ON COLUMN public.users.id IS 'Referência a auth.users.id.';

-- Política RLS para users: Utilizadores podem ver/editar o seu próprio perfil.
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow individual read access" ON public.users
FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Allow individual update access" ON public.users
FOR UPDATE USING (auth.uid() = id);

-- 2. Tabela de Projectos (projects)
-- Armazena os projectos criados pelos utilizadores.
CREATE TABLE IF NOT EXISTS public.projects (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    name text NOT NULL,
    url text,
    status text DEFAULT 'draft' CHECK (status IN ('online', 'draft', 'archived')),
    thumbnail_url text,
    created_at timestamptz DEFAULT now() NOT NULL,
    updated_at timestamptz DEFAULT now() NOT NULL
);

-- Comentários para a tabela projects
COMMENT ON TABLE public.projects IS 'Projectos criados pelos utilizadores.';

-- Trigger para actualizar updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_projects_update
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE PROCEDURE public.handle_updated_at();

-- Política RLS para projects: Utilizadores só podem gerir os seus próprios projectos.
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow full access for project owners" ON public.projects
FOR ALL USING (auth.uid() = user_id);

-- 3. Tabela de Sessões de Agentes (agent_sessions)
-- Regista as tarefas e resultados dos agentes de IA.
CREATE TABLE IF NOT EXISTS public.agent_sessions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    agent_id text NOT NULL,
    task text NOT NULL,
    status text DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'completed', 'failed')),
    started_at timestamptz DEFAULT now() NOT NULL,
    completed_at timestamptz,
    result_json jsonb
);

-- Comentários para a tabela agent_sessions
COMMENT ON TABLE public.agent_sessions IS 'Sessões de execução de agentes de IA.';

-- Política RLS para agent_sessions: Utilizadores só podem ver as suas próprias sessões.
ALTER TABLE public.agent_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow full access for session owners" ON public.agent_sessions
FOR ALL USING (auth.uid() = user_id);

-- 4. Tabela de Páginas CMS (cms_pages)
-- Armazena o conteúdo das páginas geridas pelo CMS para cada projecto.
CREATE TABLE IF NOT EXISTS public.cms_pages (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    slug text NOT NULL,
    content_json jsonb DEFAULT '{}'::jsonb,
    published_at timestamptz,
    created_at timestamptz DEFAULT now() NOT NULL,
    updated_at timestamptz DEFAULT now() NOT NULL,
    UNIQUE (project_id, slug)
);

-- Comentários para a tabela cms_pages
COMMENT ON TABLE public.cms_pages IS 'Páginas de conteúdo para cada projecto.';

-- Trigger para actualizar updated_at
CREATE TRIGGER on_cms_pages_update
  BEFORE UPDATE ON public.cms_pages
  FOR EACH ROW
  EXECUTE PROCEDURE public.handle_updated_at();

-- Política RLS para cms_pages: Utilizadores só podem gerir páginas dos seus próprios projectos.
ALTER TABLE public.cms_pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow full access for page owners via project" ON public.cms_pages
FOR ALL USING (
    auth.uid() = (
        SELECT user_id FROM public.projects WHERE id = project_id
    )
);
