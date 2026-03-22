import React, { useState, FormEvent } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import Head from 'next/head';

interface OnboardingFormData {
  userName: string;
  companyName: string;
  objective: string | null;
}

const OnboardingPage: React.FC = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<OnboardingFormData>({
    userName: '',
    companyName: '',
    objective: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const variants = {
    enter: { x: 1000, opacity: 0 },
    center: {
      x: 0,
      opacity: 1,
      transition: { x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } },
    },
    exit: {
      x: -1000,
      opacity: 0,
      transition: { x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } },
    },
  };

  const handleNext = () => {
    setError(null);
    if (currentStep === 1 && (!formData.userName.trim() || !formData.companyName.trim())) {
      setError('Por favor, preenche todos os campos.');
      return;
    }
    if (currentStep === 2 && !formData.objective) {
      setError('Por favor, seleciona um objetivo.');
      return;
    }
    setCurrentStep(prev => prev + 1);
  };

  const handlePrev = () => {
    setError(null);
    setCurrentStep(prev => prev - 1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleObjectiveSelect = (objective: string) => {
    setFormData({ ...formData, objective });
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await fetch('/api/auth/me'); // marks onboarding complete
      router.push('/dashboard');
    } catch {
      setError('Ocorreu um erro. Tenta novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const progressWidth = `${(currentStep / 3) * 100}%`;

  const objectives = [
    { id: 'criar-site', label: 'Criar site', desc: 'Lança o teu website rapidamente com IA.' },
    { id: 'gerir-conteudo', label: 'Gerir conteúdo', desc: 'Organiza e publica conteúdo de forma eficiente.' },
    { id: 'automatizar', label: 'Automatizar marketing', desc: 'Otimiza campanhas com automação inteligente.' },
    { id: 'monitorizar', label: 'Monitorizar resultados', desc: 'Acompanha métricas e otimiza o desempenho.' },
  ];

  return (
    <div className="min-h-screen bg-[#020205] text-white flex items-center justify-center p-4">
      <Head><title>Onboarding | CMTecnologia</title></Head>
      <div className="w-full max-w-2xl bg-neutral-900 rounded-2xl shadow-2xl border border-neutral-800 overflow-hidden">
        {/* Progress Bar */}
        <div className="h-1.5 bg-neutral-800">
          <div
            className="h-full bg-[#00ffc8] transition-all duration-500 ease-in-out"
            style={{ width: progressWidth }}
          />
        </div>

        <div className="p-8">
          <div className="mb-8 text-center">
            <p className="text-[#00ffc8] text-xs uppercase tracking-widest font-bold mb-2">Passo {currentStep} de 3</p>
            <h1 className="text-3xl font-black">
              {currentStep === 1 && 'Bem-vindo ao CMTecnologia!'}
              {currentStep === 2 && 'Qual é o teu objetivo?'}
              {currentStep === 3 && 'Tudo pronto!'}
            </h1>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={currentStep} variants={variants} initial="enter" animate="center" exit="exit">
              {currentStep === 1 && (
                <div className="space-y-5">
                  <p className="text-neutral-400 text-center">Vamos configurar a tua conta rapidamente.</p>
                  <div>
                    <label className="block text-neutral-300 text-sm font-semibold mb-2">O teu nome</label>
                    <input
                      type="text"
                      name="userName"
                      value={formData.userName}
                      onChange={handleChange}
                      placeholder="Nome completo"
                      className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00ffc8] text-white placeholder-neutral-500"
                    />
                  </div>
                  <div>
                    <label className="block text-neutral-300 text-sm font-semibold mb-2">Nome da empresa</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Nome da empresa"
                      className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00ffc8] text-white placeholder-neutral-500"
                    />
                  </div>
                  {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                  <div className="flex justify-end pt-4">
                    <button onClick={handleNext} className="px-8 py-3 bg-[#00ffc8] text-[#020205] font-bold rounded-xl hover:bg-teal-300 transition-colors">
                      Próximo →
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-5">
                  <p className="text-neutral-400 text-center">Personalizamos a tua experiência consoante o objetivo.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {objectives.map(obj => (
                      <button
                        key={obj.id}
                        onClick={() => handleObjectiveSelect(obj.label)}
                        className={`p-5 rounded-xl border-2 text-left transition-all duration-200 ${
                          formData.objective === obj.label
                            ? 'bg-[#00ffc8]/10 border-[#00ffc8] text-[#00ffc8]'
                            : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-[#00ffc8]/50'
                        }`}
                      >
                        <span className="block text-base font-bold mb-1">{obj.label}</span>
                        <span className="block text-xs text-neutral-500">{obj.desc}</span>
                      </button>
                    ))}
                  </div>
                  {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                  <div className="flex justify-between pt-4">
                    <button onClick={handlePrev} className="px-6 py-3 bg-neutral-800 text-neutral-300 font-bold rounded-xl hover:bg-neutral-700 transition-colors">
                      ← Anterior
                    </button>
                    <button onClick={handleNext} className="px-8 py-3 bg-[#00ffc8] text-[#020205] font-bold rounded-xl hover:bg-teal-300 transition-colors">
                      Próximo →
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-5">
                  <p className="text-neutral-400 text-center">Confirma os teus dados e começa a jornada.</p>
                  <div className="bg-neutral-800 p-6 rounded-xl border border-neutral-700 space-y-3">
                    <p className="text-neutral-300"><span className="text-[#00ffc8] font-bold">Nome:</span> {formData.userName}</p>
                    <p className="text-neutral-300"><span className="text-[#00ffc8] font-bold">Empresa:</span> {formData.companyName}</p>
                    <p className="text-neutral-300"><span className="text-[#00ffc8] font-bold">Objetivo:</span> {formData.objective}</p>
                  </div>
                  <p className="text-center text-neutral-400">Prepara-te para transformar a tua estratégia digital!</p>
                  {error && <p className="text-red-400 text-sm text-center">{error}</p>}
                  <div className="flex justify-between pt-4">
                    <button onClick={handlePrev} className="px-6 py-3 bg-neutral-800 text-neutral-300 font-bold rounded-xl hover:bg-neutral-700 transition-colors">
                      ← Anterior
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className="px-8 py-3 bg-[#00ffc8] text-[#020205] font-bold rounded-xl hover:bg-teal-300 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {isLoading ? (
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                      ) : 'Ir para o Dashboard →'}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
