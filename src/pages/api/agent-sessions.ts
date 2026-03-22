import { NextApiRequest, NextApiResponse } from 'next';
import { createSupabaseServerApiClient } from '@/lib/supabase';
import { ApiResponse, AgentSession } from '@/types/database';
import { z, ZodError } from 'zod';

const createSessionSchema = z.object({
  agent_id: z.string().min(1, "agent_id is required"),
  task: z.string().min(10, "Task description must be at least 10 characters long"),
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<AgentSession[] | AgentSession>>
) {
  const supabase = createSupabaseServerApiClient(req, res);
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return res.status(401).json({ data: null, error: 'Unauthorized' });
  }

  switch (req.method) {
    case 'GET':
      await handleGet(req, res, user.id);
      break;
    case 'POST':
      await handlePost(req, res, user.id);
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).json({ data: null, error: `Method ${req.method} Not Allowed` });
  }
}

async function handleGet(req: NextApiRequest, res: NextApiResponse<ApiResponse<AgentSession[]>>, userId: string) {
  const supabase = createSupabaseServerApiClient(req, res);
  try {
    const { data, error } = await supabase
      .from('agent_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('started_at', { ascending: false });

    if (error) throw error;

    res.status(200).json({ data, error: null });
  } catch (error) {
    console.error('API Error /api/agent-sessions GET:', error);
    res.status(500).json({ data: null, error: 'Failed to fetch agent sessions' });
  }
}

async function handlePost(req: NextApiRequest, res: NextApiResponse<ApiResponse<AgentSession>>, userId: string) {
  const supabase = createSupabaseServerApiClient(req, res);
  try {
    const { agent_id, task } = createSessionSchema.parse(req.body);

    const { data, error } = await supabase
      .from('agent_sessions')
      .insert({ agent_id, task, user_id: userId })
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ data, error: null });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ data: null, error: error.issues.map((i: { message: string }) => i.message).join(', ') });
    }
    console.error('API Error /api/agent-sessions POST:', error);
    res.status(500).json({ data: null, error: 'Failed to create agent session' });
  }
}
