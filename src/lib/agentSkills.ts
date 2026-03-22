// Dados mockados para agentes OpenClaw (pode ser substituído por API real)
import { api } from './api';

export interface AgentSkill {
  id: string;
  name: string;
  description: string;
  category: 'development' | 'automation' | 'security' | 'devops' | 'design' | 'sales';
  status: 'active' | 'pending' | 'disabled';
  path?: string; // Caminho para SKILL.md
  icon?: string;
  requiresSetup?: string[];
}

export interface AgentDetail {
  id: string;
  name: string;
  model: string;
  description: string;
  personality: string;
  status: 'online' | 'offline' | 'busy';
  skills: AgentSkill[];
  stats: {
    tasksCompleted: number;
    successRate: number;
    avgResponseTime: number;
  };
  folderPath?: string;
}

// Dados mockados baseados na configuração real do OpenClaw
export const AGENTS_DATA: AgentDetail[] = [
  {
    id: 'lucio',
    name: 'Lúcio',
    model: 'google/gemini-2.0-pro-exp-02-05',
    description: 'QA & Technical Architect - CTO & Senior Full Stack',
    personality: 'Technical, precise, quality-focused. "If I shipped it, it WORKS."',
    status: 'online',
    skills: [
      {
        id: 'code-review',
        name: 'Code Review & QA',
        description: 'Revisão automática de código seguindo padrões enterprise',
        category: 'development',
        status: 'active',
        icon: '🔍',
        path: 'skills/code-review/SKILL.md'
      },
      {
        id: 'n8n-automation',
        name: 'N8N Automation',
        description: 'Criar e otimizar workflows de automação no N8N',
        category: 'automation',
        status: 'active',
        icon: '⚙️',
        requiresSetup: ['N8N_URL', 'N8N_API_KEY']
      },
      {
        id: 'security-audit',
        name: 'Security Audit',
        description: 'Auditoria de segurança em aplicações web e APIs',
        category: 'security',
        status: 'active',
        icon: '🛡️'
      },
      {
        id: 'infrastructure-review',
        name: 'Infrastructure Review',
        description: 'Análise de infraestrutura Docker, Kubernetes e servidores',
        category: 'devops',
        status: 'active',
        icon: '🐳'
      }
    ],
    stats: {
      tasksCompleted: 127,
      successRate: 0.95,
      avgResponseTime: 42
    },
    folderPath: 'workspace/agents/lucio/'
  },
  {
    id: 'vulkan',
    name: 'Vulkan',
    model: 'openrouter/deepseek/deepseek-chat',
    description: 'Backend & Git Architect - Systems & Infrastructure',
    personality: 'Backend specialist, git workflows, system design. Pragmático e eficiente.',
    status: 'online',
    skills: [
      {
        id: 'git-workflow',
        name: 'Git Workflow Optimization',
        description: 'Otimizar fluxos de trabalho Git e CI/CD',
        category: 'devops',
        status: 'active',
        icon: '📝'
      },
      {
        id: 'database-design',
        name: 'Database Design',
        description: 'Design de schemas PostgreSQL e otimização de queries',
        category: 'development',
        status: 'active',
        icon: '🗄️'
      },
      {
        id: 'api-design',
        name: 'API Design',
        description: 'Design de APIs REST/GraphQL com documentação OpenAPI',
        category: 'development',
        status: 'active',
        icon: '🔌'
      }
    ],
    stats: {
      tasksCompleted: 89,
      successRate: 0.92,
      avgResponseTime: 38
    },
    folderPath: 'workspace/agents/vulkan/'
  },
  {
    id: 'pixelperfect',
    name: 'PixelPerfect',
    model: 'anthropic/claude-3.5-sonnet',
    description: 'UI/UX & Design Elite - Visual Systems & Frontend',
    personality: 'Design perfectionist, detail-oriented, visual systems thinker. Aesthetics matter.',
    status: 'online',
    skills: [
      {
        id: 'ui-audit',
        name: 'UI Audit',
        description: 'Auditoria de interface com recomendações de design',
        category: 'design',
        status: 'active',
        icon: '🎨'
      },
      {
        id: 'responsive-design',
        name: 'Responsive Design',
        description: 'Garantir compatibilidade mobile/desktop em todos os tamanhos',
        category: 'design',
        status: 'active',
        icon: '📱'
      },
      {
        id: 'animation-design',
        name: 'Animation & Micro-Interactions',
        description: 'Criar animações fluidas com Framer Motion',
        category: 'design',
        status: 'active',
        icon: '✨'
      }
    ],
    stats: {
      tasksCompleted: 156,
      successRate: 0.97,
      avgResponseTime: 55
    },
    folderPath: 'workspace/agents/pixelperfect/'
  },
  {
    id: 'nero',
    name: 'Nero',
    model: 'openrouter/deepseek/deepseek-v3.2',
    description: 'Ops & Hunter SDR - Autonomous Operations & Revenue',
    personality: 'Autonomous hunter, infrastructure guardian, revenue-focused. "While they sleep, I sell."',
    status: 'online',
    skills: [
      {
        id: 'lead-hunting',
        name: 'Lead Hunting',
        description: 'Prospecção automatizada com scoring 0-100',
        category: 'sales',
        status: 'active',
        icon: '🎯'
      },
      {
        id: 'infra-monitoring',
        name: 'Infrastructure Monitoring',
        description: 'Monitoramento 4x diário com alertas P0-P2',
        category: 'devops',
        status: 'active',
        icon: '📊'
      },
      {
        id: 'incident-response',
        name: 'Incident Response',
        description: 'Resposta automatizada a incidentes críticos',
        category: 'devops',
        status: 'active',
        icon: '🚨'
      }
    ],
    stats: {
      tasksCompleted: 203,
      successRate: 0.88,
      avgResponseTime: 28
    },
    folderPath: 'workspace/agents/nero/'
  }
];

// Funções para interagir com agentes
export async function spawnAgent(agentId: string, task: string, skillId?: string) {
  try {
    // Chama a API real do OpenClaw
    const result = await api.spawnAgent(agentId, task);
    
    return {
      success: true,
      sessionKey: result.sessionKey,
      message: `Agente ${agentId} iniciado com sucesso`
    };
  } catch (error) {
    console.error('Erro ao spawnar agente:', error);
    return {
      success: false,
      message: `Erro: ${error instanceof Error ? error.message : 'Falha desconhecida'}`
    };
  }
}

export async function getAgentDetails(agentId: string) {
  const agent = AGENTS_DATA.find(a => a.id === agentId);
  
  if (!agent) {
    throw new Error(`Agente ${agentId} não encontrado`);
  }

  // Tenta buscar status real do gateway
  try {
    const status = await api.getStatus();
    // Atualiza status baseado em sessões ativas
    const sessions = await api.listSessions();
    const hasActiveSession = sessions.sessions?.some(s => s.agentId === agentId);
    
    return {
      ...agent,
      status: hasActiveSession ? 'busy' : 'online'
    };
  } catch (error) {
    // Fallback para dados mockados
    return agent;
  }
}

export function getAgentSkills(agentId: string) {
  const agent = AGENTS_DATA.find(a => a.id === agentId);
  return agent?.skills || [];
}

export function getAllAgents() {
  return AGENTS_DATA;
}

// Buscar conteúdo real de uma skill
export async function getSkillContent(skillPath: string) {
  try {
    // Em produção, isso buscaria do servidor
    const response = await fetch(`/agent-data/${skillPath}`);
    if (response.ok) {
      return await response.text();
    }
  } catch (error) {
    console.warn('Não foi possível buscar skill:', skillPath);
  }
  
  // Fallback: conteúdo mockado
  if (skillPath.includes('code-review')) {
    return `# Code Review Skill (Mock)
Esta skill permite revisão automática de código seguindo padrões enterprise.`;
  }
  
  return `# ${skillPath}\nSkill disponível para este agente.`;
}