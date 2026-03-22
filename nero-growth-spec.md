Excelente! Vamos criar esses 3 ficheiros completos, seguindo as tuas especificações de design, stack e funcionalidade.

---

### Preparação (Assunções para o ambiente)

Para que estes ficheiros funcionem, assumimos que tens um projeto Next.js 14 com Pages Router, TypeScript, Tailwind CSS e Framer Motion configurados.

**1. `tailwind.config.ts` (Exemplo para as cores customizadas)**
Para usar as cores `#020205` e `#00ffc8` facilmente no Tailwind, podes adicioná-las ao teu `tailwind.config.ts`:

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'background-dark': '#020205',
        'accent-teal': '#00ffc8',
        'neutral-800': '#27272a', // Tailwind default neutral-800
        'neutral-900': '#18181b', // Tailwind default neutral-900
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config
```

**2. Instalações necessárias**

```bash
npm install framer-motion @react-email/components @react-email/tailwind @react-email/html react-email
# ou
yarn add framer-motion @react-email/components @react-email/tailwind @react-email/html react-email
```
Para o React Email, também precisas configurar o `emails/` diretório e ter o CLI para renderizar/visualizar os emails.

---

### FICHEIRO 1: `src/pages/onboarding.tsx`

Este é o wizard de 3 passos.

```tsx
// src/pages/onboarding.tsx
'use client'; // Importante para componentes que usam hooks e interatividade no Next.js Pages Router

import React, { useState, FormEvent } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';

// Definindo as interfaces para os dados do formulário
interface FormData {
  userName: string;
  companyName: string;
  objective: string | null;
}

const OnboardingPage: React.FC = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    userName: '',
    companyName: '',
    objective: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Variantes para as animações Framer Motion
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  const handleNext = (direction: number = 1) => {
    setError(null); // Clear any previous errors

    // Validação para o Step 1
    if (currentStep === 1) {
      if (!formData.userName.trim() || !formData.companyName.trim()) {
        setError('Por favor, preenche todos os campos.');
        return;
      }
    }

    // Validação para o Step 2
    if (currentStep === 2) {
      if (!formData.objective) {
        setError('Por favor, seleciona um objetivo.');
        return;
      }
    }

    setCurrentStep((prev) => prev + direction);
  };

  const handlePrev = (direction: number = -1) => {
    setError(null); // Clear any previous errors
    setCurrentStep((prev) => prev + direction);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleObjectiveSelect = (objective: string) => {
    setFormData({ ...formData, objective });
    setError(null); // Clear error when an objective is selected
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulação de uma chamada de API
    try {
      console.log('Dados do Onboarding:', formData);
      // Aqui integrarias com a tua API
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simula delay de rede

      // Redireciona para o dashboard após o sucesso
      router.push('/dashboard');
    } catch (err) {
      setError('Ocorreu um erro ao concluir a configuração. Tenta novamente.');
      console.error('Erro ao submeter onboarding:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const progressWidth = `${(currentStep / 3) * 100}%`;

  return (
    <div className="min-h-screen bg-background-dark text-neutral-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-neutral-900 rounded-lg shadow-xl p-8 relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-neutral-800 rounded-t-lg">
          <div
            className="h-full bg-accent-teal rounded-t-lg transition-all duration-500 ease-in-out"
            style={{ width: progressWidth }}
          ></div>
        </div>

        <div className="pt-4 pb-8"> {/* Added padding to account for progress bar */}
          <h2 className="text-3xl font-bold text-center text-accent-teal mb-8">
            {currentStep === 1 && 'Bem-vindo ao CMTecnologia!'}
            {currentStep === 2 && 'Qual é o teu objetivo principal?'}
            {currentStep === 3 && 'Tudo pronto!'}
          </h2>

          <AnimatePresence initial={false} mode="wait" custom={1}>
            <motion.div
              key={currentStep}
              custom={1} // direction for framer motion
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              {currentStep === 1 && (
                <div className="space-y-6">
                  <p className="text-neutral-300 text-center mb-6">
                    Vamos configurar a tua conta rapidamente para começares a potenciar o teu negócio.
                  </p>
                  <div>
                    <label htmlFor="userName" className="block text-neutral-300 text-sm font-medium mb-2">
                      O teu nome:
                    </label>
                    <input
                      type="text"
                      id="userName"
                      name="userName"
                      value={formData.userName}
                      onChange={handleChange}
                      placeholder="Nome completo"
                      className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-teal text-neutral-100 placeholder-neutral-500"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="companyName" className="block text-neutral-300 text-sm font-medium mb-2">
                      Nome da tua empresa:
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Nome da empresa"
                      className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-teal text-neutral-100 placeholder-neutral-500"
                      required
                    />
                  </div>
                  {error && <p className="text-red-500 text-center mt-4">{error}</p>}
                  <div className="flex justify-end mt-8">
                    <button
                      onClick={() => handleNext(1)}
                      className="px-6 py-3 bg-accent-teal text-background-dark font-semibold rounded-md hover:bg-opacity-80 transition-colors"
                    >
                      Próximo
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <p className="text-neutral-300 text-center mb-6">
                    Isto vai ajudar-nos a personalizar a tua experiência e mostrar-te as ferramentas certas.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['Criar site', 'Gerir conteúdo', 'Automatizar marketing', 'Monitorizar resultados'].map((obj) => (
                      <button
                        key={obj}
                        onClick={() => handleObjectiveSelect(obj)}
                        className={`
                          p-5 rounded-lg border-2 text-left transition-all duration-200
                          ${formData.objective === obj
                            ? 'bg-accent-teal/20 border-accent-teal text-accent-teal shadow-lg'
                            : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:border-accent-teal/50'
                          }
                        `}
                      >
                        <span className="block text-lg font-semibold">{obj}</span>
                        <span className="block text-sm text-neutral-400">
                          {obj === 'Criar site' && 'Lança o teu website rapidamente com os nossos modelos e IA.'}
                          {obj === 'Gerir conteúdo' && 'Organiza e publica o teu conteúdo de forma eficiente.'}
                          {obj === 'Automatizar marketing' && 'Otimiza campanhas e leads com automação inteligente.'}
                          {obj === 'Monitorizar resultados' && 'Acompanha métricas e otimiza o desempenho.'}
                        </span>
                      </button>
                    ))}
                  </div>
                  {error && <p className="text-red-500 text-center mt-4">{error}</p>}
                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => handlePrev(-1)}
                      className="px-6 py-3 bg-neutral-700 text-neutral-100 font-semibold rounded-md hover:bg-neutral-600 transition-colors"
                    >
                      Anterior
                    </button>
                    <button
                      onClick={() => handleNext(1)}
                      className="px-6 py-3 bg-accent-teal text-background-dark font-semibold rounded-md hover:bg-opacity-80 transition-colors"
                    >
                      Próximo
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="text-center space-y-6">
                  <p className="text-neutral-300 mb-6">
                    A tua configuração está quase completa. Verifica os detalhes e confirma.
                  </p>
                  <div className="bg-neutral-800 p-6 rounded-lg text-left space-y-3">
                    <p className="text-lg font-semibold text-neutral-100">
                      Nome de Utilizador: <span className="text-accent-teal">{formData.userName}</span>
                    </p>
                    <p className="text-lg font-semibold text-neutral-100">
                      Empresa: <span className="text-accent-teal">{formData.companyName}</span>
                    </p>
                    <p className="text-lg font-semibold text-neutral-100">
                      Objetivo Principal: <span className="text-accent-teal">{formData.objective}</span>
                    </p>
                  </div>
                  <p className="text-neutral-300 mt-6">
                    Prepara-te para transformar a tua estratégia digital!
                  </p>
                  {error && <p className="text-red-500 text-center mt-4">{error}</p>}
                  <div className="flex justify-between mt-8">
                    <button
                      onClick={() => handlePrev(-1)}
                      className="px-6 py-3 bg-neutral-700 text-neutral-100 font-semibold rounded-md hover:bg-neutral-600 transition-colors"
                    >
                      Anterior
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className="px-6 py-3 bg-accent-teal text-background-dark font-semibold rounded-md hover:bg-opacity-80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {isLoading ? (
                        <svg className="animate-spin h-5 w-5 text-background-dark mr-3" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      ) : (
                        'Ir para o Dashboard'
                      )}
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
```

---

### FICHEIRO 2: `emails/welcome.tsx`

Este é o email de boas-vindas usando React Email.

```tsx
// emails/welcome.tsx
import * as React from 'react';
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Img,
  Text,
  Button,
  Hr,
  Preview,
} from '@react-email/components';

interface WelcomeEmailProps {
  username?: string;
}

const WelcomeEmail: React.FC<WelcomeEmailProps> = ({ username = 'utilizador' }) => {
  const accentTeal = '#00ffc8';
  const backgroundDark = '#020205';
  const textLight = '#e0e0e0'; // Um cinza claro para o texto
  const textMuted = '#a0a0a0'; // Um cinza mais escuro para detalhes

  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000'; // Ajusta para o teu domínio real

  return (
    <Html>
      <Head>
        <style>
          {`
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif; }
            a { text-decoration: none; color: ${accentTeal}; }
            .btn { background-color: ${accentTeal}; color: ${backgroundDark}; padding: 12px 24px; border-radius: 8px; font-weight: 600; display: inline-block; }
            .hero-section { background-color: ${backgroundDark}; padding: 40px 20px; text-align: center; }
            .footer-text { color: ${textMuted}; font-size: 12px; line-height: 18px; }
          `}
        </style>
      </Head>
      <Preview>Bem-vindo ao CMTecnologia! A tua jornada de sucesso começa agora.</Preview>
      <Body style={{ backgroundColor: backgroundDark, color: textLight, margin: '0', padding: '0' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', backgroundColor: backgroundDark }}>
          {/* Hero Section */}
          <Section style={{ textAlign: 'center', paddingBottom: '20px' }}>
            <Img
              src={`${baseUrl}/static/cmtec-logo.png`} // Substitui com o caminho do teu logo
              width="150"
              height="auto"
              alt="CMTecnologia Logo"
              style={{ margin: '0 auto', display: 'block' }}
            />
            <Text style={{ fontSize: '32px', fontWeight: 'bold', color: accentTeal, margin: '20px 0 10px 0' }}>
              Desbloqueia o Poder da IA e Automação!
            </Text>
            <Text style={{ fontSize: '18px', color: textLight, margin: '0' }}>
              Olá <span style={{ color: accentTeal }}>{username}</span>,
            </Text>
          </Section>

          {/* Content Section */}
          <Section style={{ padding: '20px', backgroundColor: backgroundDark, borderRadius: '8px' }}>
            <Text style={{ fontSize: '16px', lineHeight: '24px', margin: '0 0 15px 0' }}>
              É com grande entusiasmo que te damos as boas-vindas ao CMTecnologia! Estamos aqui para te ajudar a transformar a maneira como geres o teu negócio online, com ferramentas poderosas de IA e automação.
            </Text>
            <Text style={{ fontSize: '16px', lineHeight: '24px', margin: '0 0 15px 0' }}>
              Prepara-te para otimizar os teus processos, criar conteúdo impactante e monitorizar os teus resultados como nunca antes. A tua jornada para uma maior eficiência e sucesso digital começa AGORA.
            </Text>
            <Text style={{ fontSize: '16px', lineHeight: '24px', margin: '0 0 25px 0' }}>
              Clica no botão abaixo para acederes ao teu dashboard e começares a explorar todas as funcionalidades que preparámos para ti.
            </Text>

            {/* CTA Button */}
            <Section style={{ textAlign: 'center', margin: '30px 0' }}>
              <Button
                href={`${baseUrl}/dashboard`} // Link para o dashboard
                style={{
                  backgroundColor: accentTeal,
                  color: backgroundDark,
                  padding: '14px 28px',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '18px',
                  display: 'inline-block',
                  textDecoration: 'none',
                }}
              >
                Ir para o Dashboard
              </Button>
            </Section>

            <Text style={{ fontSize: '16px', lineHeight: '24px', margin: '25px 0 0 0' }}>
              Se tiveres alguma questão, não hesites em contactar a nossa equipa de suporte.
            </Text>
            <Text style={{ fontSize: '16px', lineHeight: '24px', margin: '0' }}>
              Com os melhores cumprimentos,
              <br />
              A Equipa CMTecnologia
            </Text>
          </Section>

          <Hr style={{ borderColor: textMuted, margin: '30px 0' }} />

          {/* Footer */}
          <Section style={{ textAlign: 'center' }}>
            <Text className="footer-text">
              © {new Date().getFullYear()} CMTecnologia. Todos os direitos reservados.
            </Text>
            <Text className="footer-text">
              <a href={`${baseUrl}/unsubscribe`} style={{ color: textMuted }}>
                Cancelar subscrição
              </a>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default WelcomeEmail;
```

**Nota sobre o `emails/welcome.tsx`:**
*   **Logo:** Substitui ``${baseUrl}/static/cmtec-logo.png`` pelo caminho real do teu logo. No React Email, as imagens devem ser acessíveis publicamente.
*   **`baseUrl`:** Ajusta para o domínio do teu projeto em produção.
*   **`previewText`:** É o texto que aparece na caixa de entrada do email antes de o abrir.
*   **Styling:** O React Email usa estilos inline ou o seu próprio sistema de componentes. Evita classes Tailwind diretamente aqui, a menos que uses `@react-email/tailwind`. Para este exemplo, optei por estilos inline para máxima compatibilidade.

---

### FICHEIRO 3: `src/components/UpgradeBanner.tsx`

Este é o componente de banner para upgrade.

```tsx
// src/components/UpgradeBanner.tsx
'use client'; // Importante para componentes que usam interatividade no Next.js Pages Router

import React from 'react';
import { motion } from 'framer-motion';

const UpgradeBanner: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="flex flex-col md:flex-row items-center justify-between p-6 bg-neutral-900 border border-neutral-800 rounded-lg shadow-lg my-8 mx-auto max-w-5xl"
    >
      <div className="text-center md:text-left mb-4 md:mb-0">
        <h3 className="text-2xl font-bold text-neutral-100 mb-2">
          Upgrade para <span className="text-accent-teal">Pro</span>
        </h3>
        <p className="text-neutral-300 text-md">
          Desbloqueia o potencial máximo com a versão Pro:
        </p>
        <ul className="list-disc list-inside text-neutral-400 mt-2 space-y-1">
          <li className="text-sm">
            <span className="text-accent-teal">✓</span> Mais projetos
          </li>
          <li className="text-sm">
            <span className="text-accent-teal">✓</span> Mais agentes de IA
          </li>
          <li className="text-sm">
            <span className="text-accent-teal">✓</span> Suporte prioritário 24/7
          </li>
        </ul>
      </div>
      <div className="flex-shrink-0">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-gradient-to-r from-accent-teal to-teal-500 text-background-dark font-semibold rounded-md shadow-lg
                     hover:from-teal-500 hover:to-accent-teal transition-all duration-300 ease-in-out
                     focus:outline-none focus:ring-2 focus:ring-accent-teal focus:ring-offset-2 focus:ring-offset-neutral-900"
          onClick={() => {
            // Lógica para redirecionar para a página de upgrade
            console.log('Redirecionar para a página de upgrade Pro');
            // router.push('/upgrade'); // Se estiveres a usar o Next.js router
          }}
        >
          Fazer Upgrade
        </motion.button>
      </div>
    </motion.div>
  );
};

export default UpgradeBanner;
```

---

### Como usar os componentes:

*   **`onboarding.tsx`**: Acede a `/onboarding` no teu navegador (se estiveres a usar o Pages Router, o ficheiro `src/pages/onboarding.tsx` já define a rota).
*   **`emails/welcome.tsx`**: Para visualizar ou enviar este email, terás de usar o CLI do React Email ou integrá-lo com um serviço de envio de emails (ex: Resend, SendGrid). Podes correr `react-email dev` na raiz do teu projeto para o visualizar.
*   **`UpgradeBanner.tsx`**: Importa e usa este componente em qualquer página ou layout, por exemplo, no teu `src/pages/dashboard.tsx`:

    ```tsx
    // src/pages/dashboard.tsx
    'use client'; // Se o dashboard tiver interatividade

    import React from 'react';
    import UpgradeBanner