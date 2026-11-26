# Política de Privacidade — Cefaleia

Página estática da Política de Privacidade do **Cefaleia — Diário Inteligente**, construída com HTML, CSS e JavaScript sem dependências externas.

## Arquivos

- `index.html`: estrutura semântica e conteúdo da política;
- `styles.css`: tokens visuais, responsividade, impressão e acessibilidade;
- `script.js`: índice móvel e indicação da seção ativa;
- `assets/cefaleia-icon.png`: cópia otimizada do ícone oficial.

## Visualização local

Na raiz do repositório, execute:

```bash
python3 -m http.server 4173 --directory docs/privacy
```

Abra `http://localhost:4173`.

## Publicação no GitHub Pages

O workflow `.github/workflows/deploy-privacy.yml` publica exclusivamente esta pasta. Ele é acionado por:

- alterações em `docs/privacy/**` enviadas para a branch `dev`;
- alterações no próprio workflow enviadas para `dev`;
- execução manual pela aba **Actions** do GitHub.

### Trava de publicação

A publicação permanece bloqueada enquanto a variável do repositório `PRIVACY_POLICY_APPROVED` não tiver o valor exato `true`. Essa trava evita a exposição pública da minuta antes da validação jurídica e operacional.

Antes de liberar o deploy:

1. resolva todos os marcadores `[PENDENTE DE VALIDAÇÃO]`;
2. confirme controlador, contato, operadores, retenção, transferências e bases legais;
3. valide o canal externo de exclusão de conta;
4. crie a variável `PRIVACY_POLICY_APPROVED` com valor `true` em **Settings → Secrets and variables → Actions → Variables**;
5. configure **Settings → Pages → Build and deployment → Source** como **GitHub Actions**.

### Execução manual

Em **Actions**, abra **Deploy Cefaleia Privacy Policy**, escolha **Run workflow**, selecione a branch `dev` e confirme. O job será ignorado se a trava de aprovação não estiver liberada.

### URL pública

Depois de uma execução bem-sucedida, a URL aparece:

- no ambiente `github-pages` da execução;
- na etapa **Deploy to GitHub Pages**;
- em **Settings → Pages**.

Com base no remote atual, a URL esperada é `https://carloshdevbr.github.io/cefaleia_app/`. Ela é apenas uma previsão até o primeiro deploy ser concluído.

### Atualizações futuras

Edite os arquivos desta pasta, valide localmente e envie as alterações para `dev`. Com a variável de aprovação ativa, o push dispara uma nova publicação. Para investigar falhas, abra a execução na aba **Actions** e consulte a primeira etapa com erro.

> Não publique a versão atual como documento definitivo. Ela mantém pendências materiais identificadas na auditoria e requer validação jurídica e operacional.

## Fontes preservadas

O conteúdo deriva de `docs/compliance/privacy-policy.md` e da auditoria `docs/compliance/Cefaleia_Auditoria_LGPD_Seguranca_GooglePlay.docx`. Esses arquivos não foram modificados.
