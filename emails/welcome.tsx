import * as React from 'react';
import {
  Html,
  Head,
  Body,
  Container,
  Section,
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
  const textLight = '#e0e0e0';
  const textMuted = '#a0a0a0';

  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'https://portal-deploy-clean.vercel.app';

  return (
    <Html>
      <Head />
      <Preview>Bem-vindo ao CMTecnologia! A tua jornada de sucesso começa agora.</Preview>
      <Body style={{ backgroundColor: backgroundDark, color: textLight, margin: '0', padding: '0', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        <Container style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', backgroundColor: backgroundDark }}>
          {/* Hero Section */}
          <Section style={{ textAlign: 'center', paddingBottom: '20px', borderBottom: `1px solid ${textMuted}30` }}>
            <Text style={{ fontSize: '32px', fontWeight: '900', color: accentTeal, margin: '20px 0 5px 0', letterSpacing: '-1px' }}>
              CM<span style={{ color: textLight }}>TEC</span>
            </Text>
            <Text style={{ fontSize: '10px', color: textMuted, textTransform: 'uppercase', letterSpacing: '4px', margin: '0' }}>
              Intelligence Terminal
            </Text>
          </Section>

          {/* Content Section */}
          <Section style={{ padding: '30px 0' }}>
            <Text style={{ fontSize: '28px', fontWeight: '800', color: textLight, margin: '0 0 10px 0' }}>
              Desbloqueia o Poder da IA e Automação!
            </Text>
            <Text style={{ fontSize: '16px', color: `${textLight}cc`, margin: '0 0 15px 0' }}>
              Olá <strong style={{ color: accentTeal }}>{username}</strong>,
            </Text>
            <Text style={{ fontSize: '16px', lineHeight: '1.6', color: `${textLight}99`, margin: '0 0 15px 0' }}>
              É com enorme entusiasmo que te damos as boas-vindas ao CMTecnologia! Estamos aqui para transformar a maneira como geres o teu negócio online, com ferramentas poderosas de IA e automação.
            </Text>
            <Text style={{ fontSize: '16px', lineHeight: '1.6', color: `${textLight}99`, margin: '0 0 25px 0' }}>
              Prepara-te para otimizar os teus processos, criar conteúdo impactante e monitorizar os teus resultados como nunca antes. A tua jornada para maior eficiência digital começa <strong style={{ color: accentTeal }}>AGORA</strong>.
            </Text>

            {/* CTA Button */}
            <Section style={{ textAlign: 'center', margin: '30px 0' }}>
              <Button
                href={`${baseUrl}/dashboard`}
                style={{
                  backgroundColor: accentTeal,
                  color: backgroundDark,
                  padding: '14px 32px',
                  borderRadius: '12px',
                  fontWeight: '800',
                  fontSize: '16px',
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                Ir para o Dashboard →
              </Button>
            </Section>

            <Text style={{ fontSize: '14px', lineHeight: '1.6', color: textMuted, margin: '20px 0 0 0' }}>
              Se tiveres alguma questão, não hesites em contactar a nossa equipa de suporte.
            </Text>
            <Text style={{ fontSize: '14px', lineHeight: '1.6', color: textMuted, margin: '5px 0 0 0' }}>
              Com os melhores cumprimentos,<br />
              <strong style={{ color: textLight }}>A Equipa CMTecnologia</strong>
            </Text>
          </Section>

          <Hr style={{ borderColor: `${textMuted}30`, margin: '20px 0' }} />

          {/* Footer */}
          <Section style={{ textAlign: 'center' }}>
            <Text style={{ fontSize: '11px', color: textMuted, lineHeight: '1.6' }}>
              © {new Date().getFullYear()} CMTecnologia. Todos os direitos reservados.
            </Text>
            <Text style={{ fontSize: '11px', color: textMuted }}>
              <a href={`${baseUrl}/unsubscribe`} style={{ color: textMuted, textDecoration: 'underline' }}>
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
