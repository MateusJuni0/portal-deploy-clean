import { createBrowserClient, createServerClient, type CookieOptions } from '@supabase/ssr'
import { type ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';
import { type NextApiRequest, type NextApiResponse } from 'next';

// --- Client-Side (Browser) ---
// Use esta função em Client Components
export const createSupabaseBrowserClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

// --- Server-Side (API Routes, Server Components, Middleware) ---

// Use esta função em API Routes (pages router)
export const createSupabaseServerApiClient = (
  req: NextApiRequest,
  res: NextApiResponse
) => {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return req.cookies[name];
        },
        set(name: string, value: string, options: CookieOptions) {
          res.setHeader('Set-Cookie', `${name}=${value}; Path=${options.path}; Max-Age=${options.maxAge}; HttpOnly; SameSite=Lax; Secure`);
        },
        remove(name: string, options: CookieOptions) {
          res.setHeader('Set-Cookie', `${name}=; Path=${options.path}; Max-Age=0; HttpOnly; SameSite=Lax; Secure`);
        },
      },
    }
  );
};

// Use esta função no Middleware
export const createSupabaseMiddlewareClient = (
  req: Request,
  res: {
    headers: Headers,
    cookies: ReadonlyRequestCookies & {
        set: (name: string, value: string, options: CookieOptions) => void;
    };
  }
) => {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return res.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          res.cookies.set(name, value, options);
        },
        remove(name: string, options: CookieOptions) {
          res.cookies.set(name, '', options);
        },
      },
    }
  );
};
