export interface User {
  id: string; // uuid
  email: string;
  name?: string | null;
  avatar_url?: string | null;
  plan: 'free' | 'pro' | 'enterprise';
  onboarding_complete: boolean;
  created_at: string; // timestamptz
}

export interface Project {
  id: string; // uuid
  user_id: string; // uuid
  name: string;
  url?: string | null;
  status: 'online' | 'draft' | 'archived';
  thumbnail_url?: string | null;
  created_at: string; // timestamptz
  updated_at: string; // timestamptz
}

export interface AgentSession {
  id: string; // uuid
  user_id: string; // uuid
  agent_id: string;
  task: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  started_at: string; // timestamptz
  completed_at?: string | null; // timestamptz
  result_json?: Record<string, any> | null; // jsonb
}

export interface CmsPage {
  id: string; // uuid
  project_id: string; // uuid
  slug: string;
  content_json: Record<string, any>; // jsonb
  published_at?: string | null; // timestamptz
  created_at: string; // timestamptz
  updated_at: string; // timestamptz
}

// Wrapper padrão para todas as respostas da API
export type ApiResponse<T> = {
  data: T | null;
  error: string | null;
};
