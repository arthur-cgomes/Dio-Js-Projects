# DIO JS Projects

Monorepo com projetos JavaScript desenvolvidos durante o bootcamp da [DIO](https://dio.me) (Digital Innovation One).

---

## Estrutura do repositório

```
dio-js-projects/
├── docs/                                    # Exemplos de requests HTTP por módulo
│   ├── mario-kart/
│   │   └── race.http
│   ├── qrcode-password/
│   │   └── generator.http
│   └── shopee-cart/
│       └── cart.http
├── modules/                                 # Projetos (npm workspaces)
│   ├── mario-kart-game/                     # Simulador de corrida Mario Kart
│   ├── generate-qrCode-and-password/        # Gerador de QR Code e senhas
│   └── shopee-cart/                         # Simulador de carrinho de compras
├── .env.example                             # Referência de variáveis de ambiente
├── .gitignore
├── eslint.config.mjs                        # Configuração do ESLint (flat config)
└── package.json                             # Raiz do monorepo (npm workspaces)
```

---

## Pré-requisitos

- **Node.js** >= 20.6.0 (necessário para a flag `--env-file`)
- **npm** >= 7 (necessário para workspaces)

---

## Instalação

Clone o repositório e instale todas as dependências com um único comando na raiz:

```bash
npm install
```

O npm workspaces resolve e instala as dependências de todos os módulos em um único `node_modules` na raiz do projeto.

---

## Scripts

Execute todos os comandos a partir da **raiz** do projeto.

| Comando              | Descrição                                              |
| -------------------- | ------------------------------------------------------ |
| `npm run start:mario`  | Executa a simulação de corrida Mario Kart            |
| `npm run start:qrcode` | Inicia o gerador de QR Code e senhas via terminal    |
| `npm run start:cart`   | Executa a simulação do carrinho de compras           |
| `npm run lint`         | Analisa o código de todos os módulos com ESLint      |
| `npm run lint:fix`     | Corrige automaticamente os problemas de lint         |

---

## Módulos

### mario-kart-game

Simulação de corrida entre dois personagens do universo Mario Kart.

- **Pacote:** `@dio-js/mario-kart`
- **Entrada:** `modules/mario-kart-game/src/index.js`
- **Dependências:** nenhuma (JavaScript puro)

**Mecânica:**

A corrida é disputada em 5 rodadas. A cada rodada, um bloco de pista é sorteado:

| Bloco      | Atributo usado     | Resultado                              |
| ---------- | ------------------ | -------------------------------------- |
| RETA       | Velocidade         | Vencedor ganha 1 ponto                 |
| CURVA      | Manobrabilidade    | Vencedor ganha 1 ponto                 |
| CONFRONTO  | Poder              | Perdedor perde 1 ponto (mínimo 0)      |

**Personagens disponíveis:**

| Personagem   | Velocidade | Manobrabilidade | Poder |
| ------------ | ---------- | --------------- | ----- |
| Mario        | 4          | 3               | 3     |
| Peach        | 3          | 4               | 2     |
| Yoshi        | 2          | 4               | 3     |
| Bowser       | 5          | 2               | 5     |
| Luigi        | 3          | 4               | 4     |
| Donkey Kong  | 2          | 2               | 5     |

```bash
npm run start:mario
```

---

### generate-qrCode-and-password

Ferramenta de linha de comando para gerar QR Codes e senhas aleatórias diretamente no terminal.

- **Pacote:** `@dio-js/qrcode-password`
- **Entrada:** `modules/generate-qrCode-and-password/src/index.js`
- **Dependências:** `chalk`, `prompt`, `qrcode-terminal`

**Funcionalidades:**

- **QR Code:** recebe uma URL e exibe o QR Code no terminal
- **Senha:** gera uma senha aleatória com base nas variáveis de ambiente

**Configuração do ambiente:**

Crie um arquivo `.env` dentro da pasta do módulo a partir do exemplo:

```bash
cp modules/generate-qrCode-and-password/.env.example modules/generate-qrCode-and-password/.env
```

| Variável             | Tipo    | Descrição                                |
| -------------------- | ------- | ---------------------------------------- |
| `UPPERCASE_LETTERS`  | boolean | Inclui letras maiúsculas na senha        |
| `LOWERCASE_LETTERS`  | boolean | Inclui letras minúsculas na senha        |
| `NUMBERS`            | boolean | Inclui números na senha                  |
| `SPECIAL_CHARACTERS` | boolean | Inclui caracteres especiais na senha     |
| `PASSWORD_LENGTH`    | number  | Define o comprimento da senha gerada     |

```bash
npm run start:qrcode
```

---

### shopee-cart

Simulação de um carrinho de compras com operações de adição, remoção, listagem e cálculo de total.

- **Pacote:** `@dio-js/shopee-cart`
- **Entrada:** `modules/shopee-cart/src/index.js`
- **Dependências:** nenhuma (JavaScript puro, ES Modules)

**Operações disponíveis (`cart.js`):**

| Função                             | Descrição                                    |
| ---------------------------------- | -------------------------------------------- |
| `addItem(cart, item)`              | Adiciona um item ao carrinho                 |
| `displayCart(cart)`                | Lista todos os itens com preço e subtotal    |
| `calculateTotal(cart)`             | Exibe o total do carrinho                    |
| `deleteItem(cart, name)`           | Remove um item pelo nome                     |
| `removeItemByIndex(cart, index)`   | Remove um item pela posição                  |
| `removeItemByName(cart, name)`     | Decrementa a quantidade ou remove o item     |

```bash
npm run start:cart
```

---

## Lint

O projeto usa [ESLint](https://eslint.org) com flat config (`eslint.config.mjs`), configurado para lidar com os dois formatos de módulo presentes no monorepo: CommonJS (`mario-kart-game`) e ES Modules (`qrcode-password`, `shopee-cart`).

```bash
# Verificar todos os módulos
npm run lint

# Corrigir automaticamente
npm run lint:fix
```

---

## Variáveis de ambiente

Somente o módulo `@dio-js/qrcode-password` utiliza variáveis de ambiente.
Consulte o arquivo `.env.example` na raiz para uma visão geral, ou o `.env.example` dentro do módulo para uso direto.

```
modules/generate-qrCode-and-password/.env.example
```

---

## Tecnologias

- [Node.js](https://nodejs.org)
- [npm Workspaces](https://docs.npmjs.com/cli/v10/using-npm/workspaces)
- [ESLint](https://eslint.org)
- [chalk](https://github.com/chalk/chalk)
- [prompt](https://github.com/flatiron/prompt)
- [qrcode-terminal](https://github.com/gtanner/qrcode-terminal)
