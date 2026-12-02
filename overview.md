# WeWant — Overview

> **Quanto mais compramos, menos pagamos.**
>
> Plataforma de agregação de demanda B2B: primeiro consolidamos a intenção de compra de milhares de restaurantes; depois convidamos a indústria a disputar esse volume com suas melhores condições comerciais.

Documento vivo. Versão inicial: 2 de dezembro de 2026. Os números de mercado e de concorrentes vêm de fontes públicas listadas na [seção 15](#15-fontes); percentuais de taxa, prazos e metas marcados como **hipótese** ainda precisam ser validados em campo.

## Sumário

1. [Resumo executivo](#1-resumo-executivo)
2. [Conceito](#2-conceito)
3. [Mercado](#3-mercado)
4. [Como funciona uma campanha](#4-como-funciona-uma-campanha)
5. [Concorrentes e negócios similares](#5-concorrentes-e-negócios-similares)
6. [Lições de quem já tentou](#6-lições-de-quem-já-tentou)
7. [Posicionamento e diferenciais propostos](#7-posicionamento-e-diferenciais-propostos)
8. [Modelo de negócio](#8-modelo-de-negócio)
9. [Go-to-market](#9-go-to-market)
10. [Produto](#10-produto)
11. [Arquitetura](#11-arquitetura)
12. [Jurídico, fiscal e regulatório](#12-jurídico-fiscal-e-regulatório)
13. [Riscos](#13-riscos)
14. [Roadmap, métricas e decisões em aberto](#14-roadmap-métricas-e-decisões-em-aberto)
15. [Fontes](#15-fontes)

---

## 1. Resumo executivo

**O que é.** A WeWant organiza campanhas de compra coletiva por insumo (por exemplo, óleo de soja). Restaurantes registram quanto querem comprar e até que preço. Quando o volume consolidado é relevante, a indústria apresenta uma tabela de preços por faixa de volume. Quanto mais estabelecimentos entram, menor o preço para todos.

**O que inverte.** No modelo tradicional, a indústria paga força de vendas, distribuidor e trade marketing para encontrar compradores um a um. Na WeWant, a demanda chega pronta, verificada e com prazo: uma única ação comercial alcança milhares de CNPJs.

**O que a pesquisa mostrou.**

- A ideia de "comprar junto" não é nova nem está livre no Brasil: Clube de Compra (Recife), Dois Lugares, Foozi e Cayena disputam o mesmo comprador, e a Pantore tentou compra coletiva para restaurantes entre 2020 e 2023 antes de pivotar para crédito.
- Nenhum dos concorrentes encontrados opera a mecânica central da WeWant: **campanha pública com prazo, demanda registrada antes da oferta e preço por faixas que cai com a adesão**. Todos trabalham com catálogo de preços já negociados ou com cotação sob demanda.
- Os fracassos do setor (Frubana, Mercata, MobShop) vieram de estoque e logística próprios, de preço negociado antes de conhecer o volume e de intenção de compra que não virou pedido.

**A aposta.** A diferenciação defensável não é o desconto, é a **qualidade da demanda**: volume verificado por CNPJ, com preço-limite declarado e histórico de cumprimento. É isso que a indústria não consegue comprar em nenhum outro lugar.

**Recomendações estruturais** (detalhadas adiante):

1. Operar como intermediário sem estoque, sem frota e sem crédito no próprio balanço.
2. Entregar pela rede de distribuidores homologados da indústria vencedora, em vez de tentar eliminá-los.
3. Transformar intenção em compromisso por meio de ordens-limite ("compro X se o preço for até Y").
4. Começar em uma praça densa, com 3 a 5 insumos de curva A, antes de qualquer "compra nacional".

---

## 2. Conceito

### 2.1 O problema

| Lado | Dor hoje |
| --- | --- |
| Restaurante independente | Compra pouco, paga caro. Cota fornecedor por fornecedor no WhatsApp. Não tem acesso às condições que as grandes redes negociam direto na indústria. |
| Indústria | O pequeno food service é pulverizado e caro de atender. Depende de distribuidores, enxerga pouco o comprador final e gasta com força de vendas e trade marketing sem saber quanto volume vai gerar. |
| Distribuidor | Custo comercial alto por pedido pequeno, inadimplência e rota ociosa. |

### 2.2 A tese

Volume concentrado e previsível vale desconto. A indústria consegue dar preço melhor quando sabe, antes de produzir e vender, **quanto, onde e para quem** vai entregar. A WeWant produz exatamente essa informação e a entrega como uma oportunidade comercial única.

### 2.3 A inversão

```mermaid
flowchart LR
  subgraph Tradicional["Modelo tradicional: oferta procura demanda"]
    I1[Indústria] --> D1[Distribuidor] --> V1[Vendedor] --> R1[Restaurante]
  end
  subgraph WeWant["WeWant: demanda convoca oferta"]
    R2[Milhares de restaurantes] --> C[Campanha com volume consolidado]
    C --> I2[Indústrias disputam com tabela por faixas]
    I2 --> F[Entrega via distribuidor homologado]
    F --> R2
  end
```

### 2.4 Proposta de valor por lado

- **Restaurante:** preço de grande rede sem mudar de porte, sem mensalidade e sem negociar. Economia visível e comprovada por nota fiscal.
- **Indústria:** acesso a milhares de compradores em uma única ação, custo de aquisição pago só no sucesso, visão da curva de demanda (quanto volume existe a cada preço) e previsibilidade para planejar produção.
- **Distribuidor parceiro:** pedidos adensados por rota, sem custo comercial, com pagamento garantido pelo arranjo da campanha.

---

## 3. Mercado

- **Tamanho.** A Abrasel projeta faturamento de R$ 540 bilhões para bares e restaurantes em 2026 (R$ 495 bilhões em 2025), em mais de 1,5 milhão de estabelecimentos e cerca de 5 milhões de empregos.
- **Fragmentação.** Cerca de 90% dos estabelecimentos são pequenos, independentes e familiares, com baixo poder de barganha (dado citado pela Cayena à Exame e ao InvestNews).
- **Pressão de custo.** Segundo a Abrasel, apenas 42% dos estabelecimentos operaram com lucro em julho de 2026 e 20% fecharam no prejuízo. A cartilha de CMV da entidade aponta 25% a 40% da receita como referência de custo de insumos para pratos.
- **Ordem de grandeza do mercado de insumos.** Aplicando 28% a 35% de CMV sobre o faturamento do setor, o gasto anual com insumos fica entre R$ 150 e R$ 190 bilhões. É uma estimativa nossa, não um dado publicado.
- **Digitalização em curso.** O BEES (Ambev) está em mais de 1 milhão de pontos de venda; a Cayena passou de R$ 1 bilhão em vendas anualizadas. O dono de restaurante já pede pelo celular, o que reduz a barreira de adoção.

Consequência prática: mesmo campanhas "grandes" representam fração mínima do mercado, o que afasta o risco de poder de compra abusivo (ver [seção 12](#12-jurídico-fiscal-e-regulatório)).

---

## 4. Como funciona uma campanha

### 4.1 Telas de referência

Os protótipos conceituais abaixo orientam a experiência do comprador.

| Captação de demanda | Faixas de preço |
| --- | --- |
| ![Campanha em captação](assets/mockups/campanha-captacao.png) | ![Simulador de faixas](assets/mockups/campanha-faixas-de-preco.png) |

Elementos que precisam existir no produto: volume registrado, número de empresas participantes, meta e percentual atingido, contagem regressiva, chamada única para participar, preço de referência riscado, preço coletivo atual, faixas de preço, distância até o próximo desconto, economia percentual e economia coletiva em reais.

Duas observações sobre os protótipos:

- **Regra de faixa a definir.** Na segunda tela, com 97.000 litros o preço destacado é R$ 6,10 (barra "100 mil"), mas o texto diz que faltam 3.001 litros para o próximo desconto. As duas leituras possíveis são "até 100 mil" e "a partir de 100 mil". Recomendamos **"a partir de"**: a faixa só vale quando o volume mínimo é atingido. É a regra mais intuitiva, é a que cria o incentivo de convidar outros compradores e é a que este documento adota.
- **Pedido médio pequeno.** Na primeira tela, 87.450 litros para 1.247 empresas dá cerca de 70 litros por estabelecimento. Entregar pedidos desse tamanho porta a porta, direto da fábrica, não fecha a conta de frete. Esse número, sozinho, justifica o desenho logístico da [seção 4.5](#45-entrega-e-faturamento).

### 4.2 Ciclo de vida

```mermaid
stateDiagram-v2
  state "Captação" as Captacao
  state "Confirmação" as Confirmacao
  state "Encerrada sem sucesso" as Encerrada_sem_sucesso
  [*] --> Rascunho
  Rascunho --> Captacao: publicação
  Captacao --> Propostas: meta mínima atingida
  Captacao --> Encerrada_sem_sucesso: prazo vence sem meta
  Propostas --> Confirmacao: proposta vencedora selecionada
  Propostas --> Encerrada_sem_sucesso: nenhuma proposta válida
  Confirmacao --> Fechada: fechamento calcula preço final
  Confirmacao --> Encerrada_sem_sucesso: volume confirmado abaixo da faixa mínima
  Fechada --> Entrega: pedidos gerados
  Entrega --> Liquidada: entregas e pagamentos conciliados
  Liquidada --> [*]
  Encerrada_sem_sucesso --> [*]
```

Calendário de referência (**hipótese**, ajustar por categoria):

| Fase | Duração | O que acontece |
| --- | --- | --- |
| Captação | 7 a 10 dias | Restaurantes registram quantidade, preço-limite e marcas aceitas. Contador público e convites. |
| Propostas | 3 a 5 dias, sobreposta ao fim da captação | Indústrias convidadas enviam propostas lacradas com tabela por faixas, prazo de pagamento e cobertura de entrega. |
| Confirmação | 48 horas | A proposta vencedora é revelada. Ordens-limite compatíveis viram compromisso automaticamente; os demais confirmam ou saem. |
| Fechamento | Instantâneo | O preço final é o da faixa sustentada pelo volume confirmado. Geração dos pedidos. |
| Entrega e liquidação | 5 a 15 dias | Faturamento, entrega, conciliação por NF-e e cobrança da taxa de sucesso. |

### 4.3 Da intenção ao compromisso

Intenção de compra é barata; a indústria só dá desconto real sobre volume em que confia. A plataforma trabalha com três níveis:

1. **Interesse.** "Quero participar", com quantidade estimada. Alimenta o contador e a viralização. Não obriga.
2. **Ordem-limite.** "Compro 80 litros se o preço final for até R$ 6,20." Fica firme se a condição for atendida. É o que a indústria enxerga como demanda qualificada.
3. **Compromisso confirmado.** Ordem aceita no fechamento, com meio de pagamento ou crédito aprovado.

A soma das ordens-limite forma uma **curva de demanda**: quanto volume existe a cada preço. Essa curva é o principal ativo da plataforma perante a indústria e não existe em nenhum concorrente pesquisado.

Para manter a curva honesta:

- **Verificação.** Só participa CNPJ ativo com atividade de alimentação. Um CNPJ, um estabelecimento.
- **Tetos de quantidade.** Limite por estabelecimento compatível com porte e histórico, para evitar volume inflado.
- **Índice de confiabilidade.** Percentual histórico de compromissos honrados. Entra como peso no volume apresentado à indústria e pode dar prioridade em campanhas com lote limitado.
- **Consequência por desistência.** Perda de índice e, a partir da segunda fase do produto, sinal ou pré-autorização de pagamento.

### 4.4 Regra de preço e fechamento

- A indústria oferta uma **tabela de faixas**: volume mínimo e preço unitário.
- Todos os aceitos pagam **o mesmo preço**, o da faixa final. Ninguém é penalizado por entrar cedo.
- O fechamento escolhe **o menor preço cuja faixa é sustentada pelo volume disposto a pagá-lo**. A regra é pública e o resultado é auditável.

Com os números do protótipo e a regra "a partir de":

| Faixa (a partir de) | Preço por litro | Economia sobre R$ 7,00 |
| --- | --- | --- |
| 20.000 L | R$ 6,50 | 7,1% |
| 100.000 L | R$ 6,10 | 12,9% |
| 250.000 L | R$ 5,80 | 17,1% |
| 500.000 L | R$ 5,50 | 21,4% |

Em 100.000 litros a R$ 6,10, a economia coletiva é de R$ 90.000 sobre o preço de referência.

### 4.5 Entrega e faturamento

Recomendação: **a indústria vencedora indica distribuidores homologados por praça**, que faturam e entregam ao preço da campanha. A indústria compensa o distribuidor pelo mecanismo comercial que já usa com ele (verba, bonificação ou preço de repasse).

Motivos:

- Pedido médio pequeno torna a entrega direta inviável.
- O restaurante recebe nota de quem já entrega na rua dele, com a rota adensada pela campanha.
- A WeWant não compra nem revende mercadoria: não carrega estoque, não emite nota do produto e recolhe imposto apenas sobre a taxa de serviço.
- Evita conflito de canal, que é o principal motivo de a indústria recusar plataformas que prometem "eliminar o atravessador".

Alternativas a testar depois: retirada em ponto de coleta para ganhar mais desconto, e entrega direta da indústria para redes e grandes volumes.

---

## 5. Concorrentes e negócios similares

### 5.1 Brasil: quem disputa o mesmo comprador

| Empresa | Modelo | Quem paga | Números públicos | Diferença para a WeWant |
| --- | --- | --- | --- | --- |
| **Clube de Compra** (Recife) | Compra coletiva para food service com catálogo de preços negociados; central de compras oficial da Abrasel PE | Gratuito para o restaurante | 1.558 clientes, 18 fornecedores, 454 produtos, 1.162 pedidos por mês | Fornecedores são distribuidoras e atacados, não a indústria. Preço fixo de catálogo, sem campanha, prazo ou faixas. Atuação restrita à região metropolitana do Recife. |
| **Dois Lugares** | Central de compras direto da indústria, discurso de eliminar o atravessador | Comissão da indústria; gratuito para o restaurante | Sem números divulgados; o site informa que a plataforma está em desenvolvimento e opera por formulários | Posicionamento mais próximo do nosso, porém com catálogo de preços negociados e confronto aberto com distribuidores. |
| **Foozi** | Departamento de compras terceirizado com IA no WhatsApp; faz cotações e negociações coletivas | Assinatura mensal do restaurante | Mais de 900 restaurantes em 19 estados, R$ 400 milhões em compras sob gestão, 11 mil fornecedores, R$ 5,6 milhões de pré-seed (novembro de 2026) | Agente do comprador, pedido a pedido. Não expõe a demanda consolidada à indústria e cobra do restaurante. |
| **Cayena** | Marketplace de atacado para food service, com crédito e pagamento garantido ao fornecedor | Comissão do fornecedor | Mais de 30 mil estabelecimentos, mais de 150 fornecedores, mais de R$ 1 bilhão em vendas anualizadas, R$ 300 milhões captados em 2024 | Catálogo e entrega no dia seguinte. Resolve a compra diária, não a negociação por volume. Já fala em vender dados à indústria. |
| **VMarket, ForneceAí, Econocompras, Club da Cotação** | Ferramentas de cotação e pedido entre restaurante e fornecedores | Assinatura ou planos | VMarket: mais de 1.200 empresas | Otimizam a cotação individual. Não agregam demanda entre empresas diferentes. |
| **BEES** (Ambev) | Canal direto da indústria, com marketplace de terceiros | Indústria | Mais de 1 milhão de pontos de venda; GMV do marketplace crescendo acima de 80% ao ano em 2026 | Pertence a uma indústria. Prova que o pequeno estabelecimento compra direto pelo celular. |
| **Compra Agora** (origem Unilever) | Marketplace entre indústrias e pequeno varejo | Indústria | 530 mil cadastrados, 140 mil ativos, 30 indústrias, R$ 6 bilhões movimentados em 2024 | Foco em mercadinhos, não em restaurantes. Preço de tabela, sem agregação por campanha. |
| **Centrais de associações** (Abrasel regionais, sindicatos) | Convênios e negociações coletivas para associados | Associação ou parceiro | Abrasel PE: mais de 1.000 associados em 35 municípios | Canal de aquisição natural para nós, mais do que concorrente. |

### 5.2 Brasil: quem saiu do jogo

| Empresa | O que fazia | O que aconteceu |
| --- | --- | --- |
| **Pantore** | Compra coletiva para restaurantes (2020 a 2023), comprando em atacarejos e prometendo conexão futura com a indústria. Chegou a mais de 6 mil estabelecimentos. | Pivotou para crédito (Pantore Pay) em 2023. Os fundadores concluíram que a dor principal era capital de giro e que a aquisição 100% digital não convertia. |
| **Frubana** | Atacado digital com estoque, centros de distribuição e frota próprios. Captou US$ 271 milhões. | Encerrou a operação no Brasil em 30 de julho de 2025, depois de sair de México e Colômbia. |

### 5.3 Internacional

| Empresa | País | Modelo | O que aprender |
| --- | --- | --- | --- |
| **Buyers Edge Platform / Dining Alliance** | EUA | GPO: contratos com mais de 350 fabricantes e 175 mil itens; o restaurante continua comprando do distribuidor atual e recebe cashback trimestral | Gratuito para o restaurante, pago pela indústria, sem tocar na logística. Ponto fraco: rebate chega meses depois e o preço na nota não muda. |
| **Entegra** (Sodexo) | Global | GPO com US$ 50 bilhões de poder de compra e mais de 2.700 fornecedores contratados | Escala de compra emprestada de um grande operador. |
| **KASO** | Emirados Árabes | Plataforma de pedidos com demanda agrupada de mais de 5.000 restaurantes, economia de até 20% e crédito | Combina agregação, pedido e crédito; cobra assinatura por unidade. |
| **Bazaro** | Europa | Pedidos de vários estabelecimentos agrupados para destravar preço de palete | Mecânica de faixa automática mais próxima da nossa, em escala pequena. |
| **Groundley** | Países nórdicos | Agrega volume de pequenas e médias empresas; fornecedor define faixas contra volume agregado. Fora de alimentos | Discurso para o fornecedor: "um contrato, todos os compradores, sem custo de venda". |
| **GASTORO** | Alemanha | Marketplace de gastronomia com pedidos em grupo como recurso | Compra em grupo como funcionalidade, não como modelo. |
| **ChefMod** | EUA | Rede de compras com preço negociado mais software de contas a pagar | Monetiza o restaurante por unidade. |
| **Choco, Pepper** | Europa e EUA | Começaram como aplicativo de pedido do restaurante e migraram para software de pedidos para distribuidores | O valor capturável migrou para o lado do fornecedor. |
| **Pinduoduo** | China | Compra em equipe e modelo consumidor-para-fabricante: a demanda agregada orienta a produção | Referência conceitual direta: convite social embutido na compra e dados de demanda devolvidos ao fabricante. |
| **Mercata, MobShop** | EUA (1999 a 2001) | Pioneiros de compra coletiva online | Quebraram. Ver seção seguinte. |

### 5.4 Leitura do mapa

```mermaid
quadrantChart
  title Quem inicia a transação e com quem se negocia
  x-axis "Catálogo e cotação" --> "Demanda antes da oferta"
  y-axis "Distribuidor" --> "Indústria direta"
  quadrant-1 "Espaço da WeWant"
  quadrant-2 "Catálogo direto da indústria"
  quadrant-3 "Marketplaces e cotação"
  quadrant-4 "Agentes do comprador"
  "WeWant": [0.85, 0.85]
  "Dois Lugares": [0.3, 0.8]
  "BEES": [0.12, 0.9]
  "Compra Agora": [0.2, 0.72]
  "GPOs americanos": [0.45, 0.68]
  "Cayena": [0.15, 0.35]
  "Clube de Compra": [0.35, 0.22]
  "Cotadores": [0.25, 0.12]
  "Foozi": [0.6, 0.25]
```

O quadrante "demanda antes da oferta, direto com a indústria" está vazio no Brasil. Os vizinhos mais próximos são a Dois Lugares (mesma contraparte, mecânica diferente) e o Clube de Compra (mesmo discurso coletivo, contraparte diferente).

---

## 6. Lições de quem já tentou

1. **Não carregar ativos.** Frubana (estoque, galpões, frota) e Mercata (comprava e mantinha estoque, vendendo abaixo do custo) queimaram capital na operação física. A Cayena cresceu fazendo o oposto: usando a logística dos distribuidores.
2. **Não negociar preço antes de conhecer o volume.** A MobShop fechava preço antes de saber quantos compradores teria, e o preço saía pior. A ordem certa é a da WeWant: volume primeiro.
3. **Intenção sem compromisso não vale desconto.** O que faz a indústria baixar preço é volume firme, padronizado e denso em uma vertical.
4. **Desconto sozinho não retém.** A Pantore concluiu que a dor maior do restaurante é capital de giro. Prazo de pagamento precisa fazer parte da oferta.
5. **Aquisição é presencial e por relacionamento.** A Pantore afirmou que anúncio digital não convertia e montou equipe de porta em porta. Cayena opera com mais de 600 consultores.
6. **Fornecedor foge de plataforma que só comprime margem.** As bolsas B2B do início dos anos 2000 fracassaram porque o fornecedor via apenas transparência de preço contra ele. A indústria precisa ganhar algo além de volume: custo comercial menor, dados e previsibilidade.
7. **Densidade vale mais que tamanho.** Estudos sobre ecossistemas que falharam apontam o problema de massa crítica como causa central; a saída é rede densa em recorte estreito, não rede grande e rala.

---

## 7. Posicionamento e diferenciais propostos

### 7.1 Declaração de posicionamento

> Para o restaurante independente que paga caro por comprar pouco, a WeWant é a plataforma de compra coletiva em que a demanda se organiza antes da venda. Diferente de marketplaces e cotadores, que mostram o preço que o fornecedor decidiu, na WeWant é o volume dos compradores que define o preço.

Para a indústria: **"Uma ação comercial, milhares de compradores, pagamento só no resultado."**

### 7.2 Diferenciais

| # | Diferencial | Por que diferencia | Contra quem |
| --- | --- | --- | --- |
| 1 | **Demanda antes da oferta**, em campanha pública com meta e prazo | Ninguém no Brasil opera assim; todos partem de catálogo ou cotação | Todos |
| 2 | **Curva de demanda por ordens-limite** | Entrega à indústria algo que ela não obtém em lugar nenhum: quanto volume existe a cada preço | Dois Lugares, Clube de Compra, Cayena |
| 3 | **Preço único por faixas, com regra de fechamento pública e auditável** | Transparência total; o comprador vê o desconto cair em tempo real | GPOs (rebate opaco e atrasado) |
| 4 | **Desconto na nota, não cashback trimestral** | Efeito imediato no caixa do restaurante | Buyers Edge, Dining Alliance |
| 5 | **Distribuidor como parceiro de entrega** | Remove o conflito de canal que trava a adesão da indústria | Dois Lugares |
| 6 | **Operação sem estoque, frota ou crédito próprio** | Estrutura de custo que sobrevive a margens baixas | Frubana, Pantore (fase inicial) |
| 7 | **Índice de confiabilidade do comprador** | Converte histórico em volume mais valioso; cria custo de saída | Todos |
| 8 | **Economia comprovada por nota fiscal** | Compara o preço da campanha com o que o estabelecimento pagava antes | Promessas genéricas de "até 25%" |
| 9 | **Convite embutido na mecânica** ("faltam 3.000 litros para o próximo desconto") | Cada participante tem motivo financeiro para trazer outro; reduz custo de aquisição | Modelos com consultor para cada cliente |
| 10 | **Neutralidade** | Não pertence a indústria nem a distribuidor; todas as marcas podem disputar | BEES, Compra Agora |
| 11 | **Gratuito para o restaurante** | Remove a principal objeção de entrada | Foozi, KASO, ChefMod |
| 12 | **Campanhas recorrentes** | Ciclos mensais por insumo transformam compra pontual em contrato de fornecimento previsível | Compra coletiva de oferta única |

### 7.3 O que não somos

- Não somos marketplace para a compra de reposição do dia a dia. A WeWant cobre compras programáveis de curva A; o restaurante continua usando distribuidor, Cayena ou atacarejo para o resto.
- Não somos atacadista nem operador logístico.
- Não somos site de cupons: o desconto vem de eficiência comercial da indústria, não de queima de margem promocional.

---

## 8. Modelo de negócio

### 8.1 Fontes de receita

| Fonte | Quem paga | Quando | Observação |
| --- | --- | --- | --- |
| **Taxa de sucesso** sobre o volume liquidado da campanha | Indústria | Desde o MVP | **Hipótese:** 1,5% a 4% conforme a margem da categoria. Só é devida sobre volume entregue. |
| **Inteligência de demanda** (curva de demanda, mapa de intenção por praça, participação por marca aceita) | Indústria | Após volume relevante de dados | Sempre agregada e anonimizada. |
| **Campanhas patrocinadas** (lançamento de produto, entrada em nova praça) | Indústria | Fase 2 | A indústria abre a campanha com tabela de faixas pronta. |
| **Serviços financeiros** (prazo de pagamento, antecipação) | Parceiro financeiro, com participação para a WeWant | Fase 2 | Crédito sempre no balanço do parceiro. |
| **Plano para redes** (várias unidades, aprovação, relatórios) | Comprador | Fase 3 | Opcional; o uso básico permanece gratuito. |

### 8.2 Conta de uma campanha

Usando o protótipo: 97.000 litros a R$ 6,10 somam R$ 591.700 de volume transacionado. Com taxa de 2%, a receita é de R$ 11.834.

Conclusões:

- **Uma campanha isolada não paga a operação.** O negócio depende de portfólio (muitos insumos), recorrência (ciclos mensais) e cobertura (várias praças).
- **Commodity atrai, mas não remunera.** Óleo de soja tem margem industrial apertada: serve para formar base e gerar boca a boca. A receita deve vir de categorias com mais margem e verba comercial: laticínios, congelados, molhos, bebidas, embalagens e descartáveis, limpeza.
- **A economia do comprador é o melhor argumento de venda.** No mesmo exemplo, os restaurantes economizam R$ 87.300, mais de sete vezes a receita da plataforma.

---

## 9. Go-to-market

### 9.1 Ordem de construção

O lado difícil é o da demanda firme; com ela, a indústria vem. Sequência:

1. **Uma praça densa.** Uma região metropolitana com concentração de restaurantes e distribuidores. Campanhas nacionais ficam para depois: frete e tributação variam por estado.
2. **Três a cinco insumos de curva A**, padronizáveis e de alto giro. A central de compras da Abrasel PE lista os seus: peito de frango, mussarela, batata frita congelada, farinha de trigo, cortes bovinos e camarão.
3. **Campanha fundadora.** Uma indústria âncora comprometida de antemão com a tabela de faixas, para que a primeira campanha não termine sem oferta.

### 9.2 Canais de aquisição de restaurantes

- **Associações e sindicatos** (Abrasel regionais, sindicatos de hotéis, bares e restaurantes): oferecem a campanha como benefício ao associado.
- **Contadores e consultores de food service**: um contador atende dezenas de restaurantes.
- **Sistemas de gestão e frente de caixa**: canal de divulgação e, depois, fonte de dados de consumo.
- **Grupos de WhatsApp de donos de restaurante** e os próprios participantes, via convite com contador de faixa.
- **Consultores de campo** comissionados por estabelecimento ativado, na praça inicial.

### 9.3 Abordagem à indústria

- Chegar com a demanda já registrada: volume, número de CNPJs, mapa por bairro e curva de preço.
- Vender como canal de aquisição com custo variável, comparado ao custo de vendedor, bonificação e degustação.
- Garantir sigilo das propostas e confidencialidade do preço final quando a indústria exigir, para proteger a tabela dela em outros canais.

### 9.4 Fase zero: validar sem software

Antes de construir a plataforma, rodar uma campanha manual: página simples, cadastro por formulário e WhatsApp, planilha de consolidação e negociação presencial com duas ou três indústrias. Critérios de sucesso (**hipótese**): 150 CNPJs verificados, pelo menos uma proposta com desconto de 8% ou mais sobre o preço praticado e conversão de 60% entre intenção e pedido entregue.

---

## 10. Produto

### 10.1 Perfis de usuário

| Perfil | O que precisa fazer |
| --- | --- |
| Dono ou comprador do restaurante | Descobrir campanhas, registrar quantidade e preço-limite, convidar, confirmar, acompanhar entrega, ver economia. |
| Gestor comercial da indústria | Ver campanhas abertas e a curva de demanda, enviar proposta por faixas, acompanhar fechamento, pedidos e taxa. |
| Distribuidor parceiro | Receber pedidos por rota, informar faturamento e entrega. |
| Operador WeWant | Criar fichas de produto e campanhas, verificar cadastros, convidar indústrias, arbitrar ocorrências. |

### 10.2 Escopo do MVP

Inclui:

- Cadastro por CNPJ com verificação automática de situação e atividade.
- Página pública de campanha com contador em tempo real, meta, prazo e faixas.
- Registro de interesse e de ordem-limite, com marcas aceitas.
- Link de convite por WhatsApp com atribuição de quem convidou.
- Portal da indústria: curva de demanda agregada e envio de proposta lacrada.
- Fechamento automático com a regra de preço único.
- Geração de pedidos por distribuidor e praça; acompanhamento de entrega.
- Envio da nota fiscal pelo distribuidor para conciliação e cálculo da taxa.
- Notificações por WhatsApp e e-mail em cada mudança de fase.
- Painel "minha economia".

Fica para depois: pagamento dentro da plataforma, crédito, campanhas recorrentes automáticas, aplicativo nativo, integração com sistemas de gestão, leitura automática de notas antigas para montar o preço de referência.

### 10.3 Ficha de produto

Cada campanha se apoia em uma **ficha**: definição do insumo independente de marca (por exemplo, "óleo de soja refinado tipo 1, garrafa PET 900 ml, caixa com 20"). A ficha fixa unidade base, embalagem e critérios de qualidade. O comprador indica quais marcas aceita; a proposta de uma indústria só concorre ao volume que aceita a marca dela. Sem essa padronização, volumes de produtos diferentes seriam somados como se fossem iguais.

---

## 11. Arquitetura

### 11.1 Princípios

- **Monólito modular em Go.** Um único serviço com módulos de fronteira clara. Equipe pequena, domínio ainda em descoberta: microserviços seriam custo sem benefício.
- **PostgreSQL como fonte única de verdade**, incluindo fila de tarefas e eventos de saída. Menos peças para operar.
- **Dinheiro e quantidade em inteiros** (centavos e unidade base da ficha). Nenhum cálculo de preço com ponto flutuante.
- **Histórico imutável.** Intenções, ordens, propostas e fechamentos são registrados como eventos que não se alteram. O fechamento de cada campanha gera um retrato com hash, para auditoria por compradores, indústria e autoridades.
- **A plataforma não custodia dinheiro.** Pagamentos passam por instituição regulada com divisão na liquidação.
- **Agregado por padrão.** A indústria vê totais; dados individuais só aparecem depois do fechamento e apenas para quem vai faturar e entregar.

### 11.2 Visão de componentes

```mermaid
flowchart TB
  subgraph Canais
    PWA[Web app do comprador]
    Portal[Portal da indústria e do distribuidor]
    Back[Backoffice]
    WA[WhatsApp]
  end

  Edge["Borda: CDN, WAF, proteção contra robôs"]

  subgraph Servico["Serviço Go"]
    API[API HTTP e fluxo de eventos ao vivo]
    subgraph Modulos["Módulos"]
      ID[identity]
      CAT[catalog]
      CAMP[campaign]
      INT[intent]
      OFF[offer]
      CLR[clearing]
      ORD[order]
      BILL[billing]
      NOTI[notify]
      INS[insights]
    end
    WRK["Worker: prazos, fechamento, notificações, conciliação"]
  end

  PG[(PostgreSQL)]
  OBJ[(Armazenamento de arquivos)]

  subgraph Integracoes["Integrações"]
    CNPJ[Consulta de CNPJ]
    WAAPI[WhatsApp Business Platform]
    PSP[Instituição de pagamento com Pix e divisão]
    NFE[Notas fiscais eletrônicas]
    CRED[Parceiro de crédito]
  end

  PWA --> Edge
  Portal --> Edge
  Back --> Edge
  Edge --> API
  WA --> WAAPI --> API
  API --> Modulos
  WRK --> Modulos
  Modulos --> PG
  Modulos --> OBJ
  ID --> CNPJ
  NOTI --> WAAPI
  BILL --> PSP
  ORD --> NFE
  BILL --> CRED
```

### 11.3 Stack recomendada

| Camada | Escolha | Motivo |
| --- | --- | --- |
| Backend | Go, biblioteca padrão `net/http` com roteador leve (`chi`) | Binário único, concorrência simples para contadores ao vivo e tarefas agendadas |
| Banco | PostgreSQL com `pgx` e `sqlc` | Consultas tipadas geradas a partir de SQL; transações fortes para o fechamento |
| Tarefas | `River` (fila em Go sobre PostgreSQL) | Agendamento de prazos e reprocessamento sem infraestrutura extra |
| Tempo real | Server-Sent Events a partir do serviço Go | Contador de volume e faixa atual sem WebSocket |
| Frontend | Aplicação web progressiva em TypeScript e React, com prioridade para celular | O comprador usa o celular; os protótipos são telas móveis |
| Borda | Cloudflare (CDN, WAF, Turnstile) | Proteção das páginas públicas de campanha e do cadastro |
| Hospedagem | Contêineres gerenciados em região de São Paulo, com PostgreSQL gerenciado | Latência baixa e operação simples |
| Observabilidade | OpenTelemetry, logs estruturados (`slog`), Grafana | Rastrear cada fechamento de ponta a ponta |

### 11.4 Modelo de domínio

```mermaid
erDiagram
  ORGANIZATION ||--o{ ESTABLISHMENT : possui
  ORGANIZATION ||--o{ USER : emprega
  PRODUCT_SPEC ||--o{ CAMPAIGN : define
  CAMPAIGN ||--o{ INTENT : recebe
  ESTABLISHMENT ||--o{ INTENT : registra
  CAMPAIGN ||--o{ OFFER : recebe
  ORGANIZATION ||--o{ OFFER : envia
  OFFER ||--|{ OFFER_TIER : "contém"
  CAMPAIGN ||--o| CLEARING : resulta
  CLEARING ||--o{ COMMITMENT : aceita
  INTENT ||--o| COMMITMENT : vira
  COMMITMENT ||--|| PURCHASE_ORDER : gera
  PURCHASE_ORDER ||--o| INVOICE : faturada
  PURCHASE_ORDER ||--o| DELIVERY : entregue
  CLEARING ||--o{ FEE : origina
```

| Entidade | Papel |
| --- | --- |
| `Organization` | Empresa compradora, indústria, distribuidor ou a própria WeWant. |
| `Establishment` | Unidade com CNPJ, endereço, praça e índice de confiabilidade. |
| `ProductSpec` | Ficha do insumo: unidade base, embalagem, critérios, marcas conhecidas. |
| `Campaign` | Ficha, praças, janela de datas, meta mínima, preço de referência e estado. |
| `Intent` | Quantidade, preço-limite opcional e marcas aceitas por estabelecimento. |
| `Offer` e `OfferTier` | Proposta lacrada da indústria: faixas, prazo de pagamento, cobertura e distribuidores indicados. |
| `Clearing` | Resultado do fechamento: faixa final, volume, retrato com hash. |
| `Commitment` | Ordem aceita, com quantidade e preço finais. |
| `PurchaseOrder`, `Invoice`, `Delivery` | Execução: pedido ao distribuidor, nota fiscal e entrega. |
| `Fee` | Taxa de sucesso devida pela indústria sobre o volume liquidado. |

### 11.5 Núcleo do fechamento

O algoritmo abaixo implementa a regra da [seção 4.4](#44-regra-de-preço-e-fechamento). Foi compilado e testado com os números do protótipo, incluindo os casos em que um preço-limite baixo fica de fora ou destrava uma faixa melhor.

```go
package campaign

import (
	"cmp"
	"slices"
)

// Tier é uma faixa da tabela de preços ofertada pela indústria.
type Tier struct {
	MinVolume int64 // volume confirmado mínimo para ativar a faixa (unidade base da ficha)
	UnitPrice int64 // preço por unidade base, em centavos
}

// Commitment é a ordem-limite de um estabelecimento: "compro Quantity se o preço for <= LimitPrice".
type Commitment struct {
	EstablishmentID string
	Quantity        int64
	LimitPrice      int64 // centavos
}

// Clearing é o resultado do fechamento: um único preço para todos os aceitos.
type Clearing struct {
	Tier     Tier
	Volume   int64
	Accepted []Commitment
}

// Clear devolve o menor preço cuja faixa é sustentada pelo volume disposto a pagá-lo.
// O segundo retorno é false quando nenhuma faixa fecha (campanha não atinge a meta).
func Clear(tiers []Tier, commitments []Commitment) (Clearing, bool) {
	byPrice := slices.Clone(tiers)
	slices.SortFunc(byPrice, func(a, b Tier) int { return cmp.Compare(a.UnitPrice, b.UnitPrice) })

	for _, t := range byPrice {
		var volume int64
		var accepted []Commitment
		for _, c := range commitments {
			if c.LimitPrice >= t.UnitPrice {
				volume += c.Quantity
				accepted = append(accepted, c)
			}
		}
		if volume >= t.MinVolume {
			return Clearing{Tier: t, Volume: volume, Accepted: accepted}, true
		}
	}
	return Clearing{}, false
}
```

O fechamento roda dentro de uma transação que trava a campanha, lê as ordens válidas, grava `Clearing` e `Commitment` e publica o evento de saída. É idempotente: rodar duas vezes produz o mesmo resultado.

A seleção da proposta vencedora usa a mesma função: para cada proposta, simula-se o fechamento contra as ordens que aceitam a marca ofertada e compara-se a economia total gerada, ponderada por prazo de pagamento, cobertura de entrega e histórico do fornecedor.

### 11.6 Estrutura do repositório

```text
wewant/
  cmd/
    api/           servidor HTTP
    worker/        tarefas agendadas e consumidores de eventos
  internal/
    identity/      organizações, usuários, verificação de CNPJ, permissões
    catalog/       fichas de produto e marcas
    campaign/      ciclo de vida, prazos, contadores
    intent/        interesses e ordens-limite
    offer/         propostas lacradas e faixas
    clearing/      seleção de proposta e fechamento
    order/         pedidos, notas fiscais, entregas
    billing/       taxa de sucesso, integração de pagamento
    notify/        WhatsApp, e-mail
    insights/      agregações para a indústria
    platform/      banco, HTTP, fila, eventos, observabilidade
  migrations/      esquema SQL versionado
  web/             aplicação web
  overview.md
```

Cada módulo expõe uma interface Go e não acessa as tabelas dos outros. Se um módulo precisar virar serviço separado no futuro, a fronteira já existe.

### 11.7 Interface de programação (recorte)

| Método e rota | Uso |
| --- | --- |
| `GET /v1/campaigns` | Lista campanhas abertas por praça e categoria |
| `GET /v1/campaigns/{id}` | Detalhe público: volume, participantes, meta, faixas, prazo |
| `GET /v1/campaigns/{id}/stream` | Atualizações ao vivo do contador |
| `PUT /v1/campaigns/{id}/intent` | Cria ou altera interesse ou ordem-limite do estabelecimento |
| `POST /v1/campaigns/{id}/invites` | Gera link de convite rastreável |
| `GET /v1/supplier/campaigns/{id}/demand-curve` | Curva de demanda agregada para a indústria |
| `POST /v1/supplier/campaigns/{id}/offers` | Envia proposta lacrada |
| `POST /v1/orders/{id}/invoice` | Distribuidor anexa a nota fiscal |
| `GET /v1/me/savings` | Economia acumulada do estabelecimento |

Escritas aceitam chave de idempotência. Rotas da indústria só devolvem agregados com número mínimo de estabelecimentos por recorte.

### 11.8 Segurança e integridade

- **Identidade:** acesso por código enviado ao WhatsApp ou e-mail; vínculo do usuário ao CNPJ confirmado por dado cadastral público ou documento.
- **Permissões** por organização e papel (comprador, aprovador, comercial, operador).
- **Antifraude:** um estabelecimento por CNPJ, tetos de quantidade, detecção de cadastros em lote e de volume inflado próximo ao fim do prazo.
- **Sigilo das propostas:** conteúdo cifrado até o fim do prazo de envio; nenhum concorrente vê a proposta do outro.
- **Dados pessoais:** apenas nome, telefone e e-mail do responsável, com base legal e finalidade documentadas conforme a LGPD.

---

## 12. Jurídico, fiscal e regulatório

Os pontos abaixo são um mapa de atenção, não um parecer. Cada um exige validação com assessoria especializada antes do lançamento.

### 12.1 Concorrência

- Acordos de compra conjunta são lícitos quando têm justificativa econômica e não criam poder de compra abusivo. Em consulta envolvendo duas varejistas de materiais de construção, o Cade considerou a negociação conjunta aparentemente lícita, dada a baixa participação de mercado. A referência europeia citada pela doutrina é de 15% de participação combinada como zona de baixo risco.
- O risco relevante é a **troca de informação sensível entre concorrentes**. A WeWant atua como intermediário independente: nenhum restaurante vê volume, preço-limite ou consumo de outro; a indústria vê agregados; propostas são lacradas.
- O Cade abriu consulta pública para um guia de colaboração entre concorrentes. Acompanhar a versão final.

### 12.2 Fiscal

- A WeWant presta serviço de intermediação e fatura apenas a taxa. A venda da mercadoria é faturada pelo distribuidor ou pela indústria diretamente ao restaurante.
- Campanhas com mais de um estado envolvem diferenças de ICMS, substituição tributária e frete. Por isso o preço deve ser definido por praça, e não em uma tabela nacional única.
- A transição da reforma tributária sobre o consumo altera gradualmente essas regras nos próximos anos; o desenho de preços por praça precisa ser revisto a cada etapa.

### 12.3 Pagamentos

- Plataformas que recebem e repassam dinheiro de terceiros podem ser enquadradas como subcredenciadoras. Desde 10 de maio de 2026, a Resolução BCB 522/2025 obriga todas a participar da liquidação centralizada, sem dispensa por porte.
- O Banco Central estuda regras específicas para intermediários de Pix, incluindo marketplaces (reportagem do JOTA, novembro de 2026).
- Diretriz: **o dinheiro não passa pela conta da WeWant.** No MVP, o restaurante paga o distribuidor como já paga hoje (boleto ou Pix) e a indústria paga a taxa por cobrança separada. Quando houver pagamento na plataforma, usar instituição regulada com divisão na liquidação.

### 12.4 Contratos

- Termos de uso com a natureza da ordem-limite (proposta de compra vinculante sob condição), prazo de desistência e consequências.
- Contrato de campanha com a indústria: validade da tabela, obrigação de honrar a faixa atingida, taxa de sucesso, distribuidores indicados e nível de serviço de entrega.
- Responsabilidade por qualidade e entrega permanece com quem fatura; a WeWant medeia ocorrências.

---

## 13. Riscos

| Risco | Impacto | Mitigação |
| --- | --- | --- |
| Intenção não vira pedido | Indústria perde confiança e não volta | Ordens-limite, índice de confiabilidade, tetos de quantidade; preço final calculado só sobre volume confirmado |
| Nenhuma indústria faz proposta | Campanha fracassa em público | Indústria âncora antes de abrir; meta mínima realista; campanhas iniciais por convite |
| Conflito de canal | Indústria recusa para não irritar distribuidores | Distribuidor homologado como executor da entrega; preço final confidencial quando exigido |
| Entrega falha ou atrasa | Restaurante culpa a WeWant | Nível de serviço em contrato, acompanhamento de pedidos, avaliação do distribuidor, canal de ocorrências |
| Margem baixa em commodities | Receita insuficiente | Commodity como porta de entrada; receita em categorias de maior margem, dados e serviços financeiros |
| Falta de capital de giro do restaurante | Desiste na hora de pagar | Prazo de pagamento como critério da proposta; parceiro de crédito na fase 2 |
| Restaurante usa o preço da campanha para pressionar o fornecedor atual e não compra | Volume some no fechamento | Compromisso firme antes da revelação da proposta; preço visível apenas para participantes verificados |
| Concorrente capitalizado copia a mecânica | Perda de espaço | Velocidade na praça inicial, base com histórico de confiabilidade e relação com associações |
| Volume inflado ou cadastros falsos | Curva de demanda sem valor | Verificação de CNPJ, antifraude, auditoria do fechamento |
| Mudança regulatória em pagamentos | Retrabalho | Não custodiar recursos; parceiro regulado desde o início |

---

## 14. Roadmap, métricas e decisões em aberto

### 14.1 Roadmap

| Fase | Objetivo | Entregas |
| --- | --- | --- |
| **0. Validação manual** | Provar que a demanda agregada arranca desconto real | Página de campanha, cadastro por formulário e WhatsApp, uma campanha com indústria âncora em uma praça |
| **1. MVP** | Automatizar o ciclo completo de uma campanha | Escopo da [seção 10.2](#102-escopo-do-mvp); 3 a 5 insumos; uma praça |
| **2. Recorrência e pagamento** | Tornar o volume previsível e reduzir desistência | Campanhas mensais automáticas, pagamento com divisão, prazo via parceiro de crédito, sinal ou pré-autorização |
| **3. Escala e dados** | Multiplicar praças e monetizar inteligência | Novas regiões, painel de inteligência de demanda, plano para redes, integração com sistemas de gestão |
| **4. Novas verticais** | Reaproveitar o motor | Padarias, hotéis, mercadinhos, cozinhas industriais |

### 14.2 Métricas

- **Métrica principal:** volume entregue e liquidado por mês.
- **Qualidade da demanda:** conversão de interesse para ordem-limite, de ordem-limite para compromisso e de compromisso para entrega.
- **Valor para o comprador:** economia percentual comprovada por nota; participação em campanhas seguintes.
- **Valor para a indústria:** propostas por campanha; indústrias que repetem; custo por comprador novo comparado ao canal tradicional.
- **Crescimento:** convites enviados e aceitos por participante; tempo até a meta mínima; custo de aquisição por estabelecimento ativo.
- **Operação:** entregas no prazo; ocorrências por cem pedidos.

### 14.3 Decisões em aberto

1. **Quem fatura e entrega:** distribuidor homologado pela indústria (recomendado) ou indústria direta?
2. **Nível de compromisso no MVP:** ordem-limite vinculante desde a primeira campanha, ou interesse simples com confirmação posterior?
3. **Praça e insumos iniciais.**
4. **Semântica das faixas:** "a partir de" (recomendado) ou "até", conforme a [seção 4.1](#41-telas-de-referência).
5. **Visibilidade do preço final:** público, como nos protótipos, ou restrito a participantes verificados para proteger a tabela da indústria?
6. **Percentual da taxa de sucesso** por categoria, a testar na fase zero.
7. **Grafia da marca:** este documento usa "WeWant"; o protótipo mostra o logotipo em minúsculas.

---

## 15. Fontes

Consultadas em 2 de dezembro de 2026.

**Mercado**

- Abrasel, "Bares e restaurantes devem faturar R$ 540 bilhões em 2026": <https://abrasel.com.br/noticias/noticias/bares-e-restaurantes-devem-faturar-r-540-bilhoes-em-2026/>
- Abrasel, cartilha de CMV: <https://abrasel.com.br/site/assets/files/87141/cartilha_cmv_-_custo_de_mercadoria_vendida.pdf>

**Concorrentes no Brasil**

- Clube de Compra: <https://clubedecompra.com.br>
- Abrasel PE, lançamento da Central de Compra com o Clube de Compra: <https://pe.abrasel.com.br/noticias/noticias/abrasel-pe-lanca-central-de-compra-em-parceria-com-clube-de-compra-na-hfn-2025/>
- Dois Lugares: <https://doislugares.com.br/>
- Foozi, Startups: <https://startups.com.br/negocios/foodtech/quartzo-investe-mais-r-25m-na-foozi-apos-programa-de-aceleracao/>
- Cayena, página institucional: <https://cayena.com/sobre>
- Cayena, Exame: <https://exame.com/negocios/num-dos-maiores-cheques-do-ano-marketplace-de-atacados-capta-r-300-milhoes-rumo-a-500-cidades/>
- Cayena, InvestNews: <https://investnews.com.br/negocios/a-cayena-atriu-um-dos-principais-investidores-de-startups-mundo-o-pragmatismo-e-o-tempero/>
- VMarket: <https://www.vmarket.com.br/>
- ForneceAí: <https://www.forneceai.com.br/>
- Econocompras: <https://www.econocompras.com.br/>
- BEES, resultados do terceiro trimestre de 2026 da Ambev: <https://www.sewegroup.com.br/sewe-informa-ambev-bees-marketplace-3-tri-2026>
- Compra Agora, Brazil Economy: <https://brazileconomy.com.br/empresas/2025/03/plataforma-da-unilever-compra-agora-aprimora-o-match-entre-industrias-e-pequenos-varejos/>
- Pantore, Finsiders: <https://finsidersbrasil.com.br/reportagem-exclusiva-fintechs/pantore-vai-das-compras-coletivas-ao-credito-para-restaurantes/>
- Pantore, Brazil Journal: <https://braziljournal.com/pantore-quer-levar-a-compra-coletiva-aos-restaurantes>
- Frubana, NeoFeed: <https://neofeed.com.br/startups/frubana-que-captou-us-271-milhoes-encerra-operacoes-no-brasil/>

**Referências internacionais**

- Dining Alliance: <https://diningalliance.com/>
- Buyers Edge Platform: <https://buyersedgeplatform.com/buyers-edge-platform-overview/>
- Entegra: <https://www.entegraps.com/faq>
- KASO: <https://kaso.ai/restaurants>
- Bazaro: <https://www.bazaro.app/>
- Groundley: <https://groundley.com/suppliers>
- GASTORO: <https://gastoro.com/en/for-dealers/>
- ChefMod: <https://chefmod.com/pricing/>
- Choco: <https://choco.com/us/faq>
- Pepper, AgFunderNews: <https://agfundernews.com/inside-peppers-push-to-digitize-foodservices-long-tail-armed-with-50m-and-agentic-ai>
- Pinduoduo, prospecto na SEC: <https://www.sec.gov/Archives/edgar/data/1737806/000091205719000002/filename1.htm>
- Pinduoduo, The Flip: <https://theflip.africa/newsletter/pinduoduo-social-commerce>

**Lições históricas**

- Mercata e MobShop, apresentação de Alan S. Davis: <https://studylib.net/doc/13456169/group-buying-on-the-internet-problems-and-possibilities-a...>
- MobShop, manager magazin: <https://www.manager-magazin.de/digitales/it/a-112688.html>
- BCG, "Why Do Most Business Ecosystems Fail?": <https://www.bcg.com/publications/2020/why-do-most-business-ecosystems-fail>
- Evans e Schmalensee, "Failure to Launch: Critical Mass in Platform Businesses": <https://doi.org/10.2202/1446-9022.1256>

**Regulatório**

- Cade, consulta sobre negociação conjunta (Cassol e Todimo): <https://www.gov.br/cade/pt-br/assuntos/noticias/cade-avalia-estrategia-comercial-de-empresas-de-materiais-de-construcao>
- Machado Meyer, análise da consulta de compra conjunta: <https://www.machadomeyer.com.br/pt/inteligencia-juridica/publicacoes-ij/concorrencial-e-antitruste-ij/cade-analisa-consulta-sobre-acordo-de-compra-conjunta>
- Cade, consulta pública do guia de colaboração entre concorrentes: <https://www.gov.br/cade/pt-br/assuntos/noticias/cade-abre-consulta-publica-para-construcao-do-guia-de-colaboracao-entre-concorrentes>
- Visa, novas regras do Banco Central para marketplaces (Resolução BCB 522/2025): <https://www.visa.com.br/parceiros-visa/informacoes-para-parceiros/market-place.html>
- Celcoin, enquadramento de marketplaces e fim da dispensa por porte: <https://celcoin.com.br/articles/implementar-split-pagamento-marketplaces-brasil/>
- JOTA, via Let's Money, estudo do Banco Central sobre intermediários de cartão e Pix: <https://www.letsmoney.com.br/noticias/bc-medidas-intermediarios-pagamento-cartao-pix/>
- Banco Central, guia de implementação do Pix Automático: <https://www.bcb.gov.br/content/estabilidadefinanceira/pix/automatico/guia_pix_automatico.pdf>
