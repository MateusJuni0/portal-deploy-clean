// API para comunicação com OpenClaw Gateway
// Gateway está em http://localhost:18789

const GATEWAY_URL = 'http://localhost:18789';
const GATEWAY_TOKEN = 'b834575e10f2f623873728fe5452162a67d9aa454ee3d8d0';

export interface OpenClawAgent {
  id: string;
  name?: string;
  model?: string;
  identity?: {
    name?: string;
    theme?: string;
    emoji?: string;
    avatar?: string;
  };
  default?: boolean;
  tools?: {
    profile?: string;
    alsoAllow?: string[];
  };
}

export interface OpenClawSession {
  sessionKey: string;
  agentId: string;
  label?: string;
  createdAt: number;
}

export interface AgentsListResponse {
  requester: string;
  allowAny: boolean;
  agents: Array<{
    id: string;
    configured: boolean;
    name?: string;
    model?: string;
  }>;
}

export interface GatewayStatus {
  ok: boolean;
  mode: string;
  version: string;
  uptime: number;
  agents: {
    active: number;
    total: number;
  };
}

async function gatewayFetch(endpoint: string, options?: RequestInit) {
  const url = `${GATEWAY_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${GATEWAY_TOKEN}`,
    ...options?.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gateway API error (${response.status}): ${errorText}`);
  }

  return response.json();
}

// API functions
export const api = {
  // Get gateway status
  async getStatus(): Promise<GatewayStatus> {
    return gatewayFetch('/api/v1/status');
  },

  // List available agents
  async listAgents(): Promise<AgentsListResponse> {
    return gatewayFetch('/api/v1/agents/list');
  },

  // List active sessions
  async listSessions(): Promise<{ sessions: OpenClawSession[] }> {
    return gatewayFetch('/api/v1/sessions/list');
  },

  // Spawn a new agent session
  async spawnAgent(agentId: string, task: string): Promise<{ sessionKey: string }> {
    return gatewayFetch('/api/v1/sessions/spawn', {
      method: 'POST',
      body: JSON.stringify({
        agentId,
        task,
        timeoutSeconds: 300,
      }),
    });
  },

  // Send message to session
  async sendMessage(sessionKey: string, message: string): Promise<{ ok: boolean }> {
    return gatewayFetch(`/api/v1/sessions/${encodeURIComponent(sessionKey)}/send`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  },

  // Get session history
  async getSessionHistory(sessionKey: string, limit = 50): Promise<any> {
    return gatewayFetch(`/api/v1/sessions/${encodeURIComponent(sessionKey)}/history?limit=${limit}`);
  },
};