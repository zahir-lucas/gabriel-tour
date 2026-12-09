# Gabriel Tour — Landing page

Página única de reservas para passeios em Morro de São Paulo (@gabriel.touroficial).
Projeto independente. Usa a DU Turismo só como referência de qualidade e estrutura.

## Como abrir
Dê dois cliques em `index.html`. Para testar como site, use o Live Server do VS Code.

## Estrutura
```
gabriel-tour/
├── index.html            → estrutura das seções (HTML semântico)
├── css/style.css         → design system (cores, fontes, botões, cards)
├── js/config.js          → TODO o conteúdo editável (WhatsApp, passeios, FAQ...)
├── js/main.js            → monta os cards, links do WhatsApp e animações
├── img/                  → fotos (veja a lista abaixo)
└── BRIEFING_LANDING_PAGE.md
```

## O que editar primeiro (em `js/config.js`)
1. `whatsapp: ''` → número do Gabriel só com dígitos (ex.: `5575999999999`).
   Enquanto estiver vazio, os botões abrem o WhatsApp e a pessoa escolhe o contato.
2. Em cada passeio: `duracao`, `preco` e `inclui`. Deixe `null` se não estiver confirmado:
   a página mostra "Datas e valores direto com o Gabriel".
3. `ativo: false` esconde um passeio (o Pôr do sol está desligado até ser confirmado).
4. FAQ: troque as respostas quando o Gabriel confirmar pagamento, cancelamento e horários.

## Fotos para colocar em `/img` (com estes nomes exatos)
Enquanto a foto não existir, aparece uma arte colorida no lugar, sem ícone quebrado.

| Arquivo | Uso | Formato sugerido |
|---|---|---|
| `hero.jpg` | Fundo do topo (piscina natural, lancha ou drone) | 1920×1080, até 350 KB |
| `logo.webp` | Logo redondo no menu e no rodapé | 200×200, fundo transparente (já colocado) |
| `gabriel.jpg` | Foto do Gabriel | vertical 4:5, 800×1000 |
| `volta-a-ilha.jpg`, `boipeba.jpg`, `quadriciclo.jpg`, `bike-eletrica.jpg`, `por-do-sol.jpg` | Cards dos passeios | 1200×750 |
| `galeria-1.jpg` … `galeria-6.jpg` | Galeria | 1000×1000 (a 1ª pode ser maior) |
| `cta.jpg` | Fundo do CTA final (pôr do sol) | 1920×1080 |
| `og.jpg` | Imagem ao compartilhar o link | 1200×630 |

Dica: exporte em WebP ou JPG com qualidade 75–80% para a página carregar rápido.

## Anúncios
- Link de um passeio específico: `https://SEU-DOMINIO/#quadriciclo`
- Para saber que o contato veio do anúncio: `https://SEU-DOMINIO/?origem=anuncio#volta-a-ilha`
  A mensagem do WhatsApp termina com "(via anuncio)".
- Se instalar o Google Analytics ou o Pixel da Meta, cada clique no WhatsApp já envia o evento
  `click_whatsapp` / `Contact` com o passeio e o local do botão.

## Pendências (confirmar com o Gabriel)
- [ ] Número do WhatsApp
- [ ] Preço, duração, horário e o que inclui de cada passeio
- [ ] Pagamento, cancelamento e mau tempo
- [ ] Idade mínima (principalmente quadriciclo)
- [ ] Se vende o passeio de Pôr do sol e passeios privativos
- [ ] Fotos originais + autorização de uso de imagem
- [ ] Autorização para exibir os @ dos comentários
- [ ] Domínio (trocar o `canonical` e o `og:image` no `<head>` do index.html)
- [ ] CNPJ / Cadastur para o rodapé, se houver
