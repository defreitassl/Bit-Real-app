# BitReal

Mini app React Native com Expo para consultar cotacoes de cryptos em reais,
visualizar historico de preco e converter valores em BRL para crypto.

## Funcionalidades

- Busca as principais cryptos por market cap usando a API publica da CoinGecko.
- Exibe preco atual em BRL, variacao das ultimas 24h e horario de atualizacao.
- Converte automaticamente um valor em R$ para a crypto selecionada.
- Para Bitcoin, tambem mostra o valor convertido em sats.
- Exibe grafico historico de preco em BRL nos periodos 7D e 30D.
- Lista outras cryptos e permite selecionar outra moeda para atualizar preco,
  grafico e conversao.
- Permite atualizar os dados pelo botao "Atualizar" e por pull-to-refresh.

## Como rodar

Instale as dependencias:

```bash
npm install
```

Inicie o Expo:

```bash
npm start
```

Depois, use o QR Code no Expo Go ou escolha uma das opcoes exibidas no terminal
para abrir no Android, iOS ou web.

## Scripts

```bash
npm start
npm run android
npm run ios
npm run web
```

## Estrutura de pastas

```text
src/
  components/        Componentes visuais reutilizaveis da tela
  constants/         Cores principais do app
  hooks/             Hook de carregamento e estado de mercado
  screens/           Tela principal
  services/          Chamadas para APIs externas
  types/             Tipos TypeScript compartilhados
  utils/             Formatadores e calculos puros
```

## API usada

O app usa a CoinGecko Free API:

- `GET /coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h`
- `GET /coins/{id}/market_chart?vs_currency=brl&days=7`
- `GET /coins/{id}/market_chart?vs_currency=brl&days=30`

As chamadas ficam centralizadas em `src/services/coingeckoApi.ts`, incluindo
mensagens amigaveis para rate limit `429`, indisponibilidade do servidor
`500/502/503/504` e falhas de conexao.

## Decisao de arquitetura

O `App.tsx` apenas renderiza a `HomeScreen`. A tela principal orquestra o fluxo
de UI e usa `useCryptoMarket` para carregar moedas, historico, periodo
selecionado, moeda selecionada, refresh e estados de erro/loading.

Componentes como `PriceCard`, `CurrencyInput`, `ConversionResult`,
`PriceChart` e `CoinList` recebem props claras e nao fazem chamadas de API. Os
formatadores e calculos ficam em `src/utils`, o que facilita manutencao e testes
futuros sem acoplar regras de negocio aos componentes visuais.

## Rate limits

A CoinGecko Free API pode aplicar rate limit em momentos de muitas requisicoes.
Se o app retornar uma mensagem de limite atingido, aguarde alguns minutos e
tente atualizar novamente.

## Validacao

Para checar os tipos TypeScript:

```bash
npx tsc --noEmit
```
