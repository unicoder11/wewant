# Checklist operacional — Fase 0

## Antes de abrir a campanha

- [ ] Definir praça real (cidade/região) e ajustar texto em `campaign.json` se não for “compra nacional”
- [ ] Confirmar insumo, unidade, preço de referência e faixas com a indústria âncora
- [ ] Colocar número de WhatsApp real em `campaign.json` → `whatsapp.number` (DDI+DDD+número)
- [ ] Criar Google Form + planilha vinculada (ver README) **ou** operar só por WhatsApp no início
- [ ] Zerar ou ajustar `volume` e `establishments` para o valor real (comece em 0 / 0 se for campanha nova)
- [ ] Ajustar `closesAt` (ISO 8601 com fuso `-03:00`)
- [ ] Publicar a pasta `phase0/` (Cloudflare Pages, Netlify, S3, etc.)
- [ ] Testar: landing → participar → envio → linha na planilha ou mensagem no WhatsApp
- [ ] Testar link de convite (`?ref=`) e botão “Convidar outro estabelecimento”

## Durante a captação

- [ ] Conferir novos cadastros diariamente na planilha
- [ ] Verificar CNPJ (Receita / consulta pública) e marcar `cnpj_verificado=sim` ou `nao`
- [ ] Status sugeridos: `novo` → `cnpj_ok` → `confirmado` → `pedido` → `entregue` (ou `desistiu`)
- [ ] Atualizar `volume` e `establishments` em `campaign.json` e republicar (ou editar no host)
- [ ] Responder no WhatsApp em até 24h
- [ ] Pedir aos participantes que convidem outros (próximo desconto / contador)

## Negociação com a indústria

- [ ] Exportar da planilha: volume total, nº de CNPJs verificados, curva quantidade × preço-limite, mapa por bairro
- [ ] Enviar o pacote para 2–3 indústrias com prazo para proposta
- [ ] Registrar propostas (faixas, prazo de pagamento, cobertura de entrega)
- [ ] Critério de sucesso: pelo menos uma proposta com **≥ 8%** de desconto sobre o preço praticado

## Fechamento e entrega (manual)

- [ ] Anunciar a proposta vencedora aos participantes verificados
- [ ] Confirmar pedidos (quantidade final) por WhatsApp
- [ ] Atualizar `pedido_confirmado_litros` e marcar `pedido`
- [ ] Coordenar faturamento/entrega via distribuidor homologado ou combinado
- [ ] Marcar `entregue` e calcular economia
- [ ] Medir conversão intenção → pedido entregue (meta **60%**)

## Critérios de sucesso da fase 0

| Métrica | Meta |
| --- | --- |
| CNPJs verificados | 150 |
| Desconto na melhor proposta | ≥ 8% |
| Conversão intenção → pedido entregue | ≥ 60% |

Se as três forem batidas, a demanda agregada provou valor: seguir para o MVP (fase 1).
