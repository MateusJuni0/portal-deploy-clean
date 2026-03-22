import { NextApiRequest, NextApiResponse } from 'next';
import { createSupabaseServerApiClient } from '@/lib/supabase';
import { ApiResponse, Project } from '@/types/database';
import { z, ZodError } from 'zod';

const updateProjectSchema = z.object({
  name: z.string().min(3).optional(),
  url: z.string().url().optional().or(z.literal('')),
  status: z.enum(['online', 'draft', 'archived']).optional(),
  thumbnail_url: z.string().url().optional().or(z.literal('')),
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<Project | { id: string }>>
) {
  const supabase = createSupabaseServerApiClient(req, res);
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return res.status(401).json({ data: null, error: 'Unauthorized' });
  }

  const { id } = req.query;
  if (typeof id !== 'string') {
    return res.status(400).json({ data: null, error: 'Invalid project ID' });
  }

  switch (req.method) {
    case 'GET':
      await handleGet(req, res, user.id, id);
      break;
    case 'PUT':
      await handlePut(req, res, user.id, id);
      break;
    case 'DELETE':
      await handleDelete(req, res, user.id, id);
      break;
    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      res.status(405).json({ data: null, error: `Method ${req.method} Not Allowed` });
  }
}

async function handleGet(req: NextApiRequest, res: NextApiResponse<ApiResponse<Project>>, userId: string, projectId: string) {
  const supabase = createSupabaseServerApiClient(req, res);
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', projectId)
      .eq('user_id', userId)
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ data: null, error: 'Project not found' });

    res.status(200).json({ data, error: null });
  } catch (error) {
    console.error(`API Error /api/projects/${projectId} GET:`, error);
    res.status(500).json({ data: null, error: 'Failed to fetch project' });
  }
}

async function handlePut(req: NextApiRequest, res: NextApiResponse<ApiResponse<Project>>, userId: string, projectId: string) {
  const supabase = createSupabaseServerApiClient(req, res);
  try {
    const updateData = updateProjectSchema.parse(req.body);

    const { data, error } = await supabase
      .from('projects')
      .update(updateData)
      .eq('id', projectId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ data: null, error: 'Project not found' });

    res.status(200).json({ data, error: null });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ data: null, error: error.issues.map((i: { message: string }) => i.message).join(', ') });
    }
    console.error(`API Error /api/projects/${projectId} PUT:`, error);
    res.status(500).json({ data: null, error: 'Failed to update project' });
  }
}

async function handleDelete(req: NextApiRequest, res: NextApiResponse<ApiResponse<{ id: string }>>, userId: string, projectId: string) {
  const supabase = createSupabaseServerApiClient(req, res);
  try {
    const { error, count } = await supabase
      .from('projects')
      .delete({ count: 'exact' })
      .eq('id', projectId)
      .eq('user_id', userId);

    if (error) throw error;
    if (count === 0) return res.status(404).json({ data: null, error: 'Project not found or you do not have permission to delete it.' });

    res.status(200).json({ data: { id: projectId }, error: null });
  } catch (error) {
    console.error(`API Error /api/projects/${projectId} DELETE:`, error);
    res.status(500).json({ data: null, error: 'Failed to delete project' });
  }
}
