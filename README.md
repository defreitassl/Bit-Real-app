# BitReal

BitReal e um mini app React Native criado com Expo para consultar cotacoes de
cryptomoedas em reais. O app busca dados da CoinGecko, exibe preco atual,
variacao em 24h, historico de preco e converte um valor em BRL para a crypto
selecionada.

O projeto foi organizado para ser facil de ler em um teste tecnico: a tela fica
em `screens`, componentes visuais ficam em `components`, chamadas externas ficam
em `services`, regras de conversao e formatacao ficam em `utils`, e os tipos
compartilhados ficam em `types`.

## Funcionalidades

- Consulta as principais cryptos por market cap usando a CoinGecko Free API.
- Exibe preco atual em BRL, variacao das ultimas 24h e horario de atualizacao.
- Permite informar um valor em reais e ver a conversao para a moeda selecionada.
- Para Bitcoin, tambem exibe a conversao em sats.
- Mostra grafico historico de preco em BRL nos periodos 7D e 30D.
- Lista outras cryptos e permite trocar a moeda principal.
- Atualiza os dados pelo botao "Atualizar" e por pull-to-refresh.

## Tecnologias

- React Native
- Expo
- TypeScript
- CoinGecko Free API
- `react-native-chart-kit`
- `react-native-svg`

## Pre-requisitos

Antes de rodar o projeto, instale:

- Node.js LTS
- npm
- Expo Go no celular, caso queira testar em um dispositivo fisico

Opcionalmente, para rodar em emulador:

- Android Studio com um emulador Android configurado
- Xcode, se estiver em macOS e quiser rodar no simulador iOS

## Como executar do zero

Clone o repositorio:

```bash
git clone <url-do-repositorio>
```

Entre na pasta do projeto:

```bash
cd Bit-Real-app
```

Instale as dependencias:

```bash
npm install
```

Inicie o servidor do Expo:

```bash
npm start
```

Depois escolha uma das opcoes:

- Celular fisico: escaneie o QR Code no terminal usando o Expo Go.
- Android: pressione `a` no terminal para abrir no emulador Android.
- iOS: pressione `i` no terminal para abrir no simulador iOS.
- Web: pressione `w` no terminal para abrir no navegador.

## Scripts disponiveis

```bash
npm start
npm run android
npm run ios
npm run web
```

## Validacao

Para checar os tipos TypeScript:

```bash
npx tsc --noEmit
```

## Estrutura do projeto

```text
.
├── App.tsx
├── index.ts
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── PriceCard.tsx
│   │   ├── CurrencyInput.tsx
│   │   ├── ConversionResult.tsx
│   │   ├── PriceChart.tsx
│   │   ├── CoinList.tsx
│   │   ├── CoinListItem.tsx
│   │   ├── LoadingState.tsx
│   │   └── ErrorState.tsx
│   ├── constants/
│   │   └── colors.ts
│   ├── hooks/
│   │   └── useCryptoMarket.ts
│   ├── screens/
│   │   └── HomeScreen.tsx
│   ├── services/
│   │   └── coingeckoApi.ts
│   ├── types/
│   │   └── crypto.ts
│   └── utils/
│       ├── calculations.ts
│       └── formatters.ts
├── package.json
└── tsconfig.json
```

## Papel de cada pasta

- `App.tsx`: ponto de entrada visual. Renderiza a `HomeScreen`.
- `src/screens`: telas completas da aplicacao.
- `src/components`: componentes pequenos e reutilizaveis, sem chamadas de API.
- `src/hooks`: hooks com estado e regras de carregamento de dados.
- `src/services`: integracao com APIs externas.
- `src/utils`: funcoes puras de formatacao e calculo.
- `src/types`: interfaces e tipos TypeScript compartilhados.
- `src/constants`: valores fixos usados pela UI, como cores.

## API usada

O app usa os endpoints publicos da CoinGecko:

```text
GET /coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h
GET /coins/{id}/market_chart?vs_currency=brl&days=7
GET /coins/{id}/market_chart?vs_currency=brl&days=30
```

As chamadas ficam centralizadas em `src/services/coingeckoApi.ts`. O service
trata erros HTTP comuns e retorna mensagens amigaveis para:

- `429`: limite de requisicoes atingido.
- `500`, `502`, `503`, `504`: servidor indisponivel.
- Falhas de rede: internet indisponivel ou erro de conexao.

## Decisao de arquitetura

A `HomeScreen` orquestra a tela principal e delega o carregamento de mercado ao
hook `useCryptoMarket`. Esse hook controla lista de moedas, moeda selecionada,
periodo do grafico, dados historicos, refresh, loading e erros.

Os componentes visuais recebem props claras e nao conhecem detalhes da API. Isso
mantem a interface mais simples de manter e evita que regras de negocio fiquem
espalhadas pela UI.

As funcoes de `utils` protegem conversoes contra valores vazios, `NaN` e divisao
por zero, alem de padronizar exibicao de moeda, porcentagem, horario e sats.

## Observacao sobre rate limit

A CoinGecko Free API pode limitar requisicoes em momentos de uso intenso. Se o
app exibir uma mensagem de limite atingido, aguarde alguns minutos e tente
atualizar novamente.

## Solucao de problemas

Se o app nao abrir no celular, confirme que o dispositivo esta na mesma rede do
computador e que o Expo Go esta atualizado.

Se o emulador Android nao abrir, inicie o emulador pelo Android Studio antes de
rodar `npm run android`.

Se aparecer erro de dependencias, remova `node_modules` e instale novamente:

```bash
rm -rf node_modules
npm install
```
