# wewant

Plataforma de agregação de demanda B2B para restaurantes.

- Conceito e arquitetura: [`overview.md`](overview.md)
- Landing fase 0: [`phase0/`](phase0/)

## Deploy na Vercel (landing)

O build copia `phase0/` → `public/` e publica o site estático.

### Opção A — Dashboard (recomendado)

1. Em [vercel.com/new](https://vercel.com/new), importe `unicoder11/wewant`.
2. Framework Preset: **Other**.
3. Build Command: `npm run build` (já vem do `vercel.json`).
4. Output Directory: `public`.
5. Deploy.

URLs:
- `/` → landing
- `/participar` → formulário (`cleanUrls`)

### Opção B — CLI

```bash
npm i -g vercel   # se ainda não tiver
vercel link       # liga ao projeto/time
vercel --prod
```

### Depois do deploy

1. Edite `phase0/campaign.json` → `whatsapp.number` com o número real (DDI+DDD).
2. (Opcional) Configure `googleForm` para gravar intenções na planilha.
3. Commit + push → a Vercel redeploya sozinha.

## Dev local

```bash
npm run dev
# http://127.0.0.1:8765
```
