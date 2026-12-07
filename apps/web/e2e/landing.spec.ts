// Páginas públicas do ecossistema: /, /aluno, /professores, /escola, /faculdade (mais /privacidade e /termos).
// Cobre CSP, metadados, animações, o formulário de contato e navegação por teclado.
// A API é simulada na rota (nenhum lead de verdade é enviado).
//
//   NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321 NEXT_PUBLIC_SUPABASE_ANON_KEY=local NEXT_PUBLIC_API_URL=http://localhost:3001 pnpm --filter @notaa/web build
//   pnpm --filter @notaa/web exec playwright test e2e/landing.spec.ts
import { expect, test, type Page } from '@playwright/test';
import { juridicoCompleto } from '../lib/publico/juridico';

// Com os dados da empresa vazios, o formulário fica indisponível e as páginas legais saem sem o texto.
// Contra E2E_BASE_URL, use um ambiente com o mesmo lib/publico/juridico.ts.
const JURIDICO_COMPLETO = juridicoCompleto();

const ROTAS = [
  { rota: '/', titulo: /Nota A: um ambiente para cada papel/, h1: /Aprenda\./ },
  { rota: '/aluno', titulo: /Nota A para alunos/, h1: /O próximo/ },
  { rota: '/professores', titulo: /Nota A Professor/, h1: /Seu olhar\./ },
  { rota: '/escola', titulo: /Nota A para escolas/, h1: /Uma escola\./ },
  { rota: '/faculdade', titulo: /Nota A Faculdade/, h1: /Aprender/ },
] as const;

/** Junta as violações de CSP e os erros de console para o teste afirmar que não houve nenhum. */
function vigiar(page: Page) {
  const problemas: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') problemas.push(`console: ${m.text().slice(0, 200)}`);
  });
  page.on('pageerror', (e) => problemas.push(`pageerror: ${e.message.slice(0, 200)}`));
  page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) =>
      console.error(`CSP: ${e.violatedDirective} bloqueou ${e.blockedURI || 'inline'} (${(e.sample || '').slice(0, 60)})`),
    );
  });
  return problemas;
}

for (const { rota, titulo, h1 } of ROTAS) {
  test.describe(rota, () => {
    test('responde 200 com título, h1, canonical, Open Graph e CSP com nonce', async ({ page }) => {
      const problemas = vigiar(page);
      const resposta = await page.goto(rota);
      expect(resposta?.status()).toBe(200);
      await expect(page).toHaveTitle(titulo);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', rota === '/' ? /^https?:\/\/[^/]+\/?$/ : new RegExp(`${rota}$`));
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\/nota-a\.jpg$/);
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'pt_BR');

      const csp = resposta?.headers()['content-security-policy'] ?? '';
      expect(csp).toMatch(/script-src 'self' 'nonce-[^']+'/);
      expect(csp).not.toMatch(/script-src[^;]*'unsafe-inline'/);
      expect(csp).toContain("frame-ancestors 'none'");
      expect(resposta?.headers()['x-content-type-options']).toBe('nosniff');

      await page.waitForLoadState('networkidle');
      expect(problemas, 'violações de CSP e erros de console').toEqual([]);
    });

  });
}

test('a imagem de compartilhamento existe e os endereços antigos redirecionam', async ({ request }) => {
  for (const nome of ['home', 'aluno', 'professores', 'escola', 'faculdade']) {
    const resposta = await request.get(`/og/${nome}.png`, { maxRedirects: 0 });
    expect(resposta.status()).toBe(308);
    expect(resposta.headers().location).toBe('/og/nota-a.jpg');
  }
  const imagem = await request.get('/og/nota-a.jpg');
  expect(imagem.ok()).toBe(true);
  expect(imagem.headers()['content-type']).toContain('image/jpeg');
});

test('sitemap e robots cobrem as páginas públicas', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const caminho of ['/aluno', '/professores', '/escola', '/faculdade']) {
    expect(sitemap).toContain(`${caminho}</loc>`);
  }
  for (const caminho of ['/privacidade', '/termos']) {
    if (JURIDICO_COMPLETO) expect(sitemap).toContain(`${caminho}</loc>`);
    else expect(sitemap).not.toContain(`${caminho}</loc>`);
  }
  expect(sitemap).not.toContain('/dashboard');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/User-Agent: \*/i);
});

test('/professor continua sendo o painel autenticado, e a landing fica em /professores', async ({ page }) => {
  await page.goto('/professor');
  // Sem sessão, o painel redireciona para o login; a landing é outra rota.
  await page.waitForURL(/\/login/);
  const r = await page.goto('/professores');
  expect(r?.status()).toBe(200);
});

test('/aluno mantém a capa do caderno depois da abertura', async ({ page }) => {
  await page.goto('/aluno', { waitUntil: 'domcontentloaded' });
  const palco = page.locator('[data-aluno-stage]');
  const capa = palco.getByText('UM CADERNO DE POSSIBILIDADES', { exact: true });
  await expect(capa).toBeVisible();
  await expect(page.locator('[data-abertura-ambiente="aluno"]')).toHaveAttribute(
    'data-abertura-pronta',
    'true',
  );
  await expect(capa).toBeVisible();
  await expect(palco.locator('[data-cena], canvas')).toHaveCount(0);
});

const scriptGsap = 'script[src="/vendor/gsap.min.js"]';
const scriptScrollTrigger = 'script[src="/vendor/ScrollTrigger.min.js"]';

test('Professor e Faculdade reaproveitam os scripts de animação ao navegar', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('/professores');
  await expect(page.locator('[data-prof-effects="true"]')).toBeAttached();
  await expect(page.locator(scriptGsap)).toHaveCount(1);
  await expect(page.locator(scriptScrollTrigger)).toHaveCount(1);

  await page.getByRole('navigation', { name: 'Rodapé Professor' }).getByRole('link', { name: 'Faculdade' }).click();
  await expect(page).toHaveURL(/\/faculdade$/, { timeout: 20000 });
  await expect(page.locator('#faculdade-titulo')).toContainText('Aprender');
  await expect.poll(
    () => page.locator('#proposta-titulo').evaluate((titulo) => Boolean(titulo.getAttribute('style'))),
    { timeout: 10000 },
  ).toBe(true);
  await expect(page.locator(scriptGsap)).toHaveCount(1);
  await expect(page.locator(scriptScrollTrigger)).toHaveCount(1);

  await page.goBack();
  await expect(page.locator('[data-prof-effects="true"]')).toBeAttached();
  await expect(page.locator(scriptGsap)).toHaveCount(1);
});

test('Professor e Faculdade exibem o conteúdo com movimento reduzido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const rota of ['/professores', '/faculdade']) {
    await page.goto(rota);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator(scriptGsap)).toHaveCount(0);
  }
});

test.describe('formulários de lead desativados (dados da empresa vazios)', () => {
  test.skip(JURIDICO_COMPLETO, 'só vale com lib/publico/juridico.ts incompleto');

  test('home informa que o contato está em preparação e não coleta dados', async ({ page }) => {
    let enviou = false;
    await page.route('**/leads', (r) => ((enviou = true), r.abort()));
    await page.goto('/');
    const contato = page.locator('#contato');
    await expect(contato.getByText('O contato online está em preparação.')).toBeVisible();
    await expect(contato.locator('form')).toHaveCount(0);
    expect(enviou).toBe(false);
  });

  test('/privacidade e /termos: 200, noindex e sem o texto legal', async ({ page }) => {
    for (const rota of ['/privacidade', '/termos']) {
      const r = await page.goto(rota);
      expect(r?.status()).toBe(200);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      await expect(page.getByText('Esta página ainda não está disponível.')).toBeVisible();
      await expect(page.locator('main h2')).toHaveCount(0);
      await expect(page.getByText(/CNPJ|LGPD|Lei Geral de Proteção/)).toHaveCount(0);
    }
  });
});

test.describe('formulários de lead', () => {
  test.skip(!JURIDICO_COMPLETO, 'os formulários só existem com lib/publico/juridico.ts completo');

  test('home: erros por campo, foco no primeiro, e nada é enviado', async ({ page }) => {
    let enviou = false;
    await page.route('**/leads', (r) => ((enviou = true), r.fulfill({ status: 202, json: { ok: true } })));
    await page.goto('/#contato');
    await page.getByRole('button', { name: 'Quero conhecer' }).click();
    await expect(page.getByText('Informe seu nome.')).toBeVisible();
    await expect(page.getByText(/nome@instituicao\.com\.br/)).toBeVisible();
    await expect(page.getByText(/Marque a autorização/)).toBeVisible();
    await expect(page.getByLabel('Seu nome')).toBeFocused();
    await expect(page.getByLabel('Seu nome')).toHaveAttribute('aria-invalid', 'true');
    expect(enviou).toBe(false);
  });

  test('home: envia com consentimento, sem a isca, e anuncia o resultado', async ({ page }) => {
    let corpo: Record<string, unknown> | null = null;
    await page.route('**/leads', (r) => {
      corpo = r.request().postDataJSON();
      return r.fulfill({ status: 202, json: { ok: true } });
    });
    await page.goto('/');
    await page.getByLabel('Seu nome').fill('Marina Souza');
    await page.getByLabel('Seu e-mail').fill('marina@escola.test');
    await page.getByLabel('Eu sou').selectOption('gestor');
    await page.getByLabel(/Autorizo o Nota A/).check();
    await page.getByRole('button', { name: 'Quero conhecer' }).click();
    await expect(page.getByRole('status')).toContainText('Pedido recebido');
    await expect(page.getByRole('status')).toBeFocused();
    expect(corpo).toMatchObject({ origem: 'contato', perfil: 'gestor', consentimento: true, website: '' });
    expect(String((corpo as unknown as Record<string, unknown>).versaoPolitica)).toMatch(/rascunho/);
  });

  test('o formulário de contato liga o consentimento à política de privacidade', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /política de privacidade/ }).first()).toHaveAttribute('href', '/privacidade');
    const r = await page.goto('/privacidade');
    expect(r?.status()).toBe(200);
    await expect(page.locator('main h2').first()).toBeVisible();
  });
});

test.describe('teclado', () => {
  test('escola: as etapas de preparação trocam por Enter e anunciam o estado', async ({ page }) => {
    await page.goto('/escola');
    const vinculos = page.getByRole('button', { name: 'Explorar etapa 2: Organize os vínculos' });
    await vinculos.focus();
    await page.keyboard.press('Enter');
    await expect(vinculos).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('heading', { name: 'Organize os vínculos' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Explorar etapa 1: Defina a base' })).toHaveAttribute('aria-pressed', 'false');
  });

  test('faculdade: as perguntas abrem e fecham pelo teclado', async ({ page }) => {
    await page.goto('/faculdade');
    const pergunta = page.locator('summary').filter({ hasText: 'Já posso usar o ambiente Faculdade?' });
    await pergunta.focus();
    await page.keyboard.press('Enter');
    const resposta = page.getByText(/Ainda não\. O módulo está em desenvolvimento/);
    await expect(resposta).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(resposta).toBeHidden();
  });

  test('o primeiro foco é o atalho para o conteúdo', async ({ page }) => {
    await page.goto('/aluno');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Ir para o conteúdo' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#conteudo')).toBeVisible();
  });

  test('home: as faixas de soluções são links reais para as quatro rotas', async ({ page }) => {
    await page.goto('/');
    const hrefs = await page.locator('#ambientes a').evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).getAttribute('href')));
    expect(hrefs).toEqual(['/aluno', '/professores', '/escola', '/faculdade']);
  });
});
