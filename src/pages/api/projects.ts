import { NextApiRequest, NextApiResponse } from 'next';
import { createSupabaseServerApiClient } from '@/lib/supabase';
import { ApiResponse, Project } from '@/types/database';
import { z, ZodError } from 'zod';

const createProjectSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters long"),
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<Project[] | Project>>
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

async function handleGet(req: NextApiRequest, res: NextApiResponse<ApiResponse<Project[]>>, userId: string) {
  const supabase = createSupabaseServerApiClient(req, res);
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.status(200).json({ data, error: null });
  } catch (error) {
    console.error('API Error /api/projects GET:', error);
    res.status(500).json({ data: null, error: 'Failed to fetch projects' });
  }
}

async function handlePost(req: NextApiRequest, res: NextApiResponse<ApiResponse<Project>>, userId: string) {
  const supabase = createSupabaseServerApiClient(req, res);
  try {
    const { name } = createProjectSchema.parse(req.body);

    const { data, error } = await supabase
      .from('projects')
      .insert({ name, user_id: userId })
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ data, error: null });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ data: null, error: error.issues.map((i: { message: string }) => i.message).join(', ') });
    }
    console.error('API Error /api/projects POST:', error);
    res.status(500).json({ data: null, error: 'Failed to create project' });
  }
}
