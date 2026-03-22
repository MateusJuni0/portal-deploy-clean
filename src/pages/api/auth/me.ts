import { NextApiRequest, NextApiResponse } from 'next';
import { createSupabaseServerApiClient } from '@/lib/supabase';
import { ApiResponse, User } from '@/types/database';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse<User>>
) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ data: null, error: `Method ${req.method} Not Allowed` });
  }

  const supabase = createSupabaseServerApiClient(req, res);

  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return res.status(401).json({ data: null, error: 'Unauthorized: No active session' });
    }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      console.error('API Error /api/auth/me:', error);
      return res.status(500).json({ data: null, error: 'Failed to fetch user profile' });
    }

    if (!data) {
        return res.status(404).json({ data: null, error: 'User profile not found' });
    }

    return res.status(200).json({ data, error: null });

  } catch (e) {
    const error = e as Error;
    console.error('API Exception /api/auth/me:', error);
    return res.status(500).json({ data: null, error: 'An unexpected error occurred.' });
  }
}
