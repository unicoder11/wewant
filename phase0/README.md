# WeWant — Fase 0 (kit leve)

Validação manual: landing da campanha + formulário de intenção + WhatsApp + planilha. Sem backend.

## Conteúdo

| Arquivo | Função |
| --- | --- |
| `index.html` | Landing da campanha (progresso, countdown, faixas, CTA) |
| `participar.html` | Formulário de intenção |
| `campaign.json` | **Única fonte de verdade** dos números e contatos |
| `styles.css` / `app.js` | UI e lógica no cliente |
| `assets/oleo-soja.jpg` | Imagem do hero (substituível) |
| `ops/consolidacao-template.csv` | Modelo da planilha operacional |
| `ops/checklist.md` | Roteiro do dia a dia da campanha |

## Subir localmente

Na pasta `phase0/`:

```bash
python3 -m http.server 8080
```

Abra <http://localhost:8080>.

> Abrir o HTML direto como `file://` pode bloquear o `fetch` de `campaign.json`. Use um servidor estático.

## Publicar

Qualquer host estático serve. Exemplos:

- **Cloudflare Pages:** aponte o diretório do projeto para `phase0` (ou faça upload da pasta).
- **Netlify / GitHub Pages / S3+CloudFront:** publique o conteúdo de `phase0/`.

Depois de cada alteração em `campaign.json` (volume, prazo, WhatsApp), republicar ou editar o arquivo no host.

## Configurar a campanha

Edite `campaign.json`:

1. `whatsapp.number` — só dígitos, com DDI (`55…`).
2. `volume` / `establishments` / `goal` / `closesAt`.
3. `tiers` — faixas com `minVolume` e `unitPriceCents` (regra **a partir de**).
4. `referencePriceCents` — preço de referência para calcular economia.
5. Textos (`title`, `subtitle`, `banner`, `cta`).

### Ligar o Google Form (planilha)

1. Crie um Google Form com os campos: Nome, WhatsApp, CNPJ, Estabelecimento, Cidade, Bairro, Quantidade, Preço-limite, Marcas, Ref.
2. Vincule o form a uma planilha (Respostas → Planilha).
3. Abra o formulário publicado → “Inspecionar” → encontre o `<form action="https://docs.google.com/forms/d/e/.../formResponse">` e os `name="entry.XXXX"`.
4. Preencha em `campaign.json`:

```json
"googleForm": {
  "actionUrl": "https://docs.google.com/forms/d/e/FORM_ID/formResponse",
  "embedUrl": "",
  "entryIds": {
    "name": "entry.111",
    "whatsapp": "entry.222",
    "cnpj": "entry.333",
    "establishment": "entry.444",
    "city": "entry.555",
    "neighborhood": "entry.666",
    "quantity": "entry.777",
    "limitPrice": "entry.888",
    "brands": "entry.999",
    "ref": "entry.000"
  }
}
```

5. Alternativa: cole a URL de embed em `embedUrl` para mostrar o form do Google dentro de `participar.html` (o formulário nativo fica oculto).

Sem `actionUrl` + `entryIds`, o botão **Enviar intenção** abre o WhatsApp com os dados — suficiente para o primeiro dia.

Importe `ops/consolidacao-template.csv` na planilha (ou copie as colunas) e use `ops/checklist.md` no dia a dia.

## Convites

- A landing aceita `?ref=codigo` e repassa para o formulário.
- “Convidar outro estabelecimento” abre share nativo ou WhatsApp com o link da campanha.

## Critérios de sucesso

Medidos na planilha / operação (não no site):

- 150 CNPJs verificados
- ≥ 1 proposta com ≥ 8% de desconto
- ≥ 60% de conversão intenção → pedido entregue
