# Revisão e limpeza — 1 de dezembro de 2026

## Escopo

Inventário dos arquivos versionados, análise dos imports estáticos e dinâmicos, usos das classes dos CSS Modules, referências a assets, manifests dos workspaces, scripts de verificação, documentação e configuração de build. A revisão cobre web, API, worker, pacotes compartilhados, migrações e o clone de referência.

## Limpeza aplicada

- Removidas as cenas 3D antigas de Professor e Escola, seus exports em `Palcos.tsx` e o fallback antigo de Professor. Nenhuma das páginas atuais importava esses componentes.
- Removidas 73 regras CSS sem uso das versões anteriores da hero de Professor, incluindo seus ajustes responsivos. O CSS da hero atual continua separado.
- Centralizadas as cores decorativas das páginas públicas nos tokens: 22 valores novos, além do reaproveitamento de valores existentes. Os valores de cor foram mantidos.
- Distribuições de terceiros, clone de referência, resultados de testes e arquivos temporários excluídos das ferramentas de lint/formatação. As regras de qualidade continuam ativas para o código do Nota A.
- Corrigida a verificação de cores para não analisar distribuições de terceiros e saídas de deploy. Removida uma entrada duplicada de `.vercel` no `.gitignore`.

## Arquivos preservados após conferência

- Frames dos livros: carregados pela sequência de abertura e personalizados pelo worker. Não são imagens duplicadas dispensáveis.
- Bibliotecas em `public/vendor/`: GSAP, plugins, Lenis e Motion são carregados dinamicamente pelas páginas. Licenças e documentação foram preservadas.
- Imagens Open Graph: os caminhos são montados dinamicamente pelo helper de metadados.
- Fallback e cena do Aluno: continuam em uso.
- Helper de auditoria do banco: importado por testes da API e do worker por alias de pacote.
- Migrações, snapshots e políticas: fazem parte do histórico do banco e não foram tratados como arquivos duplicados.
- Clone `aardvark-frontend/`: 311 arquivos de referência, fora dos workspaces. Nenhuma alteração ou remoção foi feita nele.

Não foram encontradas duplicatas exatas por conteúdo entre os assets públicos do Nota A e os assets do pacote de UI. A busca por imports não justificou a remoção de dependências diretas.

## Validação

- ESLint: passou para `apps`, `packages` e `scripts`.
- Verificação de cores e sincronização dos tokens: passaram.
- TypeScript: passou nos 12 workspaces com configuração de tipos.
- Testes automatizados: 1.640 testes passaram em 70 arquivos de teste, distribuídos por 11 workspaces. O pacote de prompts não possui suíte de testes.
- Build web de produção: passou, com 33 páginas estáticas geradas e rotas dinâmicas compiladas. Foi necessário liberar a rede para o download das fontes pelo Next.js.

Os testes incluem API, banco de testes local, worker, contratos, motores, importação, UI e lógica da web. Isso não equivale a validar manualmente cada fluxo com serviços de produção.

## Pontos que merecem uma próxima etapa

1. `apps/web/e2e/landing.spec.ts` ainda descreve títulos, cenas 3D e contato por e-mail de versões antigas das páginas. Não foi executado como validação da interface atual. Deve ser atualizado com os comportamentos atuais antes de ser usado como critério de publicação.
2. Os CSS Modules da home, Professor e Aluno continuam grandes. A limpeza removeu regras comprovadamente mortas; separar os estilos restantes por componente exige uma refatoração com comparação visual em desktop e celular.
3. Há carregadores semelhantes de bibliotecas de animação nas páginas. Eles podem ser unificados em uma etapa específica, conferindo navegação entre rotas, falhas de carregamento e desmontagem das animações.
4. O gerenciador disponível neste ambiente é pnpm 11, enquanto o projeto declara pnpm 9.15.9. Para não reinstalar dependências nem alterar o lockfile durante a limpeza, as verificações foram executadas diretamente com os binários locais instalados.

O layout, o livro do footer, as bordas arredondadas e os recursos ativos não foram redesenhados nesta revisão.
