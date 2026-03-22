```markdown
# Project Intake: SAGA-PORTAL-CM-PRODUCTION-001

## 1. Objectivo do Projecto

**Nome do Projecto:** `portal-cm-v2`
**SAGA ID:** `saga-portal-cm-production-001`
**Objectivo:** Transformar o `portal-cm-v2` de um protótipo com dados mock para um SaaS de produção totalmente funcional. A operação envolve a integração completa com Supabase para base de dados, autenticação e APIs, seguida de um rigoroso controlo de qualidade, deploy para produção na Vercel e implementação de features de onboarding para o utilizador final.

---

## 2. Delegação de Agentes (SAGA Pipeline)

A execução será sequencial e bloqueante. Cada agente só inicia a sua tarefa após a conclusão e aprovação da fase anterior.

### Fase 1: VALKYRIE (Backend & Infrastructure Foundation)
- **Agente:** `VALKYRIE`
- **Task ID:** `valkyrie-portal-cm-db-api-001`
- **Acção:** `build_supabase_backend`
- **Descrição:** Implementar toda a infraestrutura de backend no Supabase. Instalar dependências, criar o schema da base de dados, gerar migrations, configurar RLS para segurança, e construir as API routes necessárias para a aplicação. Implementar o middleware de autenticação.

### Fase 2: NEXUS (Frontend Integration & Data Connection)
- **Agente:** `PIXELPERFECT`
- **Task ID:** `pixel-portal-cm-frontend-connect-001`
- **Acção:** `connect_frontend_to_supabase`
- **Descrição:** Remover todos os dados mock (`src/lib/mockData.ts`). Conectar o Supabase client (`@supabase/ssr`) à aplicação Next.js. Refatorar todas as 15+ páginas e componentes para consumir dados reais via Supabase, implementando estados de loading, erro e sucesso.

### Fase 3: LÚCIO (Quality Assurance Gate)
- **Agente:** `LÚCIO`
- **Task ID:** `lucio-portal-cm-qa-gate-001`
- **Acção:** `run_full_qa_audit`
- **Descrição:** Executar uma auditoria de qualidade completa no código e na aplicação funcional. A avaliação inclui análise estática, testes de performance, verificação de fluxos de utilizador e segurança. **Esta fase é um portão de qualidade (QA Gate): um score inferior a 9.0/10.0 bloqueia o deploy.**

### Fase 4: VULKAN (Deployment & Production Release)
- **Agente:** `VULKAN`
- **Task ID:** `vulkan-portal-cm-deploy-prod-001`
- **Acção:** `deploy_to_production`
- **Descrição:** Realizar o deploy da aplicação para a Vercel. Configurar todas as variáveis de ambiente de produção (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, etc.) e garantir que o deploy é bem-sucedido. Verificar a saúde da aplicação em produção.

### Fase 5: NERO (User Growth & Onboarding)
- **Agente:** `NERO`
- **Task ID:** `nero-portal-cm-onboarding-001`
- **Acção:** `build_onboarding_flow`
- **Descrição:** Desenvolver e implementar features pós-lançamento focadas na experiência do novo utilizador. Isto inclui um wizard de onboarding, configuração de templates de email transacionais e a adição de um Call-to-Action (CTA) para upgrade de plano.

---

## 3. Dependências Entre Agentes

```mermaid
graph TD
    A[1. VALKYRIE: Backend] --> B[2. PIXELPERFECT: Frontend]
    B --> C{3. LÚCIO: QA Gate >= 9.0}
    C -- Aprovado --> D[4. VULKAN: Deploy]
    C -- Reprovado --> B
    D --> E[5. NERO: Onboarding]
```
- **PIXELPERFECT** depende da conclusão de **VALKYRIE**.
- **LÚCIO** depende da conclusão de **PIXELPERFECT**.
- **VULKAN** depende da aprovação de **LÚCIO** (score >= 9.0).
- **NERO** depende do deploy bem-sucedido de **VULKAN**.

---

## 4. Critérios de Aceitação por Agente

### ✅ VALKYRIE (`valkyrie-portal-cm-db-api-001`)
-   `@supabase/ssr` e `zod` estão instalados no `package.json`.
-   Schema do Supabase definido e migrations SQL geradas e aplicadas.
-   Políticas de Row-Level Security (RLS) estão ativas em todas as tabelas sensíveis.
-   API routes em Next.js (`/api/...`) existem para todas as operações CRUD.
-   Middleware (`src/middleware.ts`) protege rotas privadas, redirecionando utilizadores não autenticados.
-   As chaves `SUPABASE_URL` e `SUPABASE_ANON_KEY` do ambiente de desenvolvimento são entregues.

### ✅ PIXELPERFECT (`pixel-portal-cm-frontend-connect-001`)
-   O ficheiro `src/lib/mockData.ts` foi completamente eliminado.
-   Todas as chamadas de dados usam o Supabase client, não `fetch` para localhost.
-   Todas as páginas e componentes renderizam dados dinâmicos do Supabase.
-   A UI lida de forma explícita com estados de `loading`, `error` e `empty data`.
-   Fluxos de autenticação (Login, Signup, Logout) estão a funcionar contra o Supabase Auth.
-   O comando `npm run build` executa sem erros.

### ✅ LÚCIO (`lucio-portal-cm-qa-gate-001`)
-   Relatório de linting e type-checking sem erros críticos.
-   Scores Lighthouse/PageSpeed acima de 90 para Performance, Acessibilidade, e Best Practices.
-   Nenhuma vulnerabilidade de segurança óbvia (e.g., chaves expostas, RLS mal configurada).
-   Todos os fluxos de utilizador core foram testados e funcionam como esperado.
-   **Score final da auditoria é igual ou superior a 9.0/10.0.**
-   Output: Relatório de QA e um booleano `PROCEED_TO_DEPLOY`.

### ✅ VULKAN (`vulkan-portal-cm-deploy-prod-001`)
-   Projeto configurado no dashboard da Vercel.
-   Variáveis de ambiente de produção estão configuradas e seguras.
-   O deploy para o branch principal é concluído com sucesso.
-   O URL de produção (e.g., `portal-cm.vercel.app`) retorna um status HTTP 200 via `curl`.
-   Output: URL de produção funcional.

### ✅ NERO (`nero-portal-cm-onboarding-001`)
-   Um novo wizard de onboarding é acionado para novos utilizadores após o primeiro login.
-   O estado de conclusão do onboarding é persistido na base de dados do Supabase.
-   Emails transacionais (e.g., "Bem-vindo") são enviados via Supabase Auth Hooks ou Triggers.
-   Um componente de CTA para "Upgrade" é visível para utilizadores no plano base.
-   As novas features foram deployadas e verificadas no ambiente de produção.

---

## 5. Registo no KERNEL_HUB

A SAGA `saga-portal-cm-production-001` foi registada no KERNEL_HUB. O estado inicial foi definido como `PENDING`.

**Prova de Delegação (Entrada KERNEL_HUB):**
```json
{
  "saga-portal-cm-production-001": {
    "status": "PENDING",
    "objective": "Take portal-cm-v2 from mock data to a fully functional, production-ready SaaS on Supabase and Vercel.",
    "assignee": "DANTE",
    "tasks": [
      {
        "task_id": "valkyrie-portal-cm-db-api-001",
        "agent": "VALKYRIE",
        "status": "PENDING",
        "depends_on": null
      },
      {
        "task_id": "pixel-portal-cm-frontend-connect-001",
        "agent": "PIXELPERFECT",
        "status": "BLOCKED",
        "depends_on": "valkyrie-portal-cm-db-api-001"
      },
      {
        "task_id": "lucio-portal-cm-qa-gate-001",
        "agent": "LÚCIO",
        "status": "BLOCKED",
        "depends_on": "pixel-portal-cm-frontend-connect-001"
      },
      {
        "task_id": "vulkan-portal-cm-deploy-prod-001",
        "agent": "VULKAN",
        "status": "BLOCKED",
        "depends_on": "lucio-portal-cm-qa-gate-001"
      },
      {
        "task_id": "nero-portal-cm-onboarding-001",
        "agent": "NERO",
        "status": "BLOCKED",
        "depends_on": "vulkan-portal-cm-deploy-prod-001"
      }
    ],
    "artifacts": [],
    "last_updated": "2024-05-21T10:00:00Z"
  }
}
```

**Plano de acção aprovado. A iniciar a delegação da primeira tarefa para VALKYRIE.**

```
📊 **Context Status:** 7.8k / 1.0M | **TPM:** 8k | **RPM:** 650 | **Modo:** PREMIUM
```