import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { createSupabaseBrowserClient } from '@/lib/supabase';
import { Loader2, Mail, ArrowRight, Lock } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSent(false);
    setIsLoading(true);

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      });
      if (error) throw error;
      setSent(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro desconhecido.';
      setError(`Falha: ${msg}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020205] flex items-center justify-center overflow-hidden relative font-sans text-white">
      {/* Fundo Estelar */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,#1a2a44_0%,#020205_80%)]" />

      {/* Dante Flutuante (SVG Animado) */}
      <motion.div
        initial={{ y: 0, rotate: 0 }}
        animate={{
          y: isFocused ? -180 : [0, -20, 0],
          rotate: isFocused ? 0 : [0, 5, 0],
          scale: isFocused ? 0.8 : 1,
        }}
        transition={{ duration: isFocused ? 0.5 : 4, repeat: isFocused ? 0 : Infinity, ease: "easeInOut" }}
        className="absolute z-10 w-40 h-40 filter drop-shadow-[0_0_15px_rgba(0,255,200,0.4)] pointer-events-none"
        style={{ top: isFocused ? '15%' : '30%' }}
      >
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 10L80 30V70L50 90L20 70V30L50 10Z" stroke="#00ffc8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="35" cy="45" r="3" fill="#00ffc8">
            <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="65" cy="45" r="3" fill="#00ffc8">
            <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
          </circle>
          <path d="M40 65H60" stroke="#00ffc8" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* Círculo de Energia */}
      <div className="absolute w-[500px] h-[500px] border border-dashed border-[#00ffc8]/20 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none" />

      {/* Card de Login */}
      <div className="glass-card bg-[#0a0a0f]/70 backdrop-blur-xl border border-white/5 rounded-3xl p-10 w-full max-w-md relative z-20 shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black tracking-tighter mb-1">CM<span className="text-teal-400">TEC</span></h1>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em]">Intelligence Terminal</p>
        </div>

        {sent ? (
          <div className="text-center bg-green-900/30 border border-green-500/40 text-green-300 p-6 rounded-xl">
            <h3 className="font-bold text-lg mb-2">Verifica o teu email</h3>
            <p className="text-sm text-green-400/80">
              Enviámos um link mágico para <strong>{email}</strong>. Clica nele para aceder.
            </p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-slate-500 text-[10px] uppercase font-bold ml-1 flex items-center gap-2">
                <Mail className="w-3 h-3" /> Secure Identity
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="identidade@empresa.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
                required
              />
            </div>

            {error && <p className="text-sm text-red-400 text-center">{error}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-br from-[#00ffc8] to-[#008f7a] text-[#020205] font-black text-xs uppercase tracking-widest py-4 rounded-xl hover:shadow-[0_0_30px_rgba(0,255,200,0.4)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>Iniciar Protocolo <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>
        )}

        <div className="mt-12 flex items-center justify-center gap-2 opacity-30 text-[8px] uppercase tracking-widest">
          <Lock className="w-3 h-3" />
          Encryption: Active | Dante OS v5.0
        </div>
      </div>
    </div>
  );
}
