import React from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { Zap, Users, Headphones } from 'lucide-react';

const UpgradeBanner: React.FC = () => {
  const router = useRouter();

  const benefits = [
    { icon: Zap, label: 'Mais projetos — sem limites' },
    { icon: Users, label: 'Mais agentes de IA ativos' },
    { icon: Headphones, label: 'Suporte prioritário 24/7' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 bg-neutral-900 border border-[#00ffc8]/20 rounded-2xl shadow-lg"
    >
      <div>
        <h3 className="text-xl font-black text-white mb-1">
          Upgrade para <span className="text-[#00ffc8]">Pro</span>
        </h3>
        <p className="text-neutral-400 text-sm mb-3">Desbloqueia o potencial máximo:</p>
        <ul className="space-y-1.5">
          {benefits.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-sm text-neutral-300">
              <Icon className="w-3.5 h-3.5 text-[#00ffc8] shrink-0" />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => router.push('/settings/deploy')}
        className="shrink-0 px-8 py-3 bg-gradient-to-r from-[#00ffc8] to-teal-500 text-[#020205] font-black text-sm rounded-xl shadow-[0_0_20px_rgba(0,255,200,0.25)] hover:shadow-[0_0_30px_rgba(0,255,200,0.4)] transition-all"
      >
        Fazer Upgrade
      </motion.button>
    </motion.div>
  );
};

export default UpgradeBanner;
