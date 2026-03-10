# Projeto: Poker Math Trainer

## Documentação Principal (Raiz)
- `agent.md`: Definições do agente e diretrizes do projeto.
- `math_trainer.md`: Descrição das fórmulas e lógica do treinador.
- `Todo.md`: Acompanhamento do progresso das tarefas.
- `navigation.md`: Mapa da estrutura de arquivos (este arquivo).

## Aplicativo (diretório `app/`)
O frontend é desenvolvido em React + TypeScript usando Vite.

### Configurações
- `package.json`: Dependências e scripts do projeto.
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`: Configurações do TypeScript.
- `vite.config.ts`: Configuração do bundler Vite.
- `eslint.config.js` / `eslint.config.ts`: Configurações de linting.

### Código Fonte (`app/src/`)
- `main.tsx`: Ponto de entrada da aplicação.
- `App.tsx`: Componente principal que gerencia o estado das telas (Home, Menu e Modos de Treino).
- `interface/`: Componentes visuais reutilizáveis:
    - `Menu.tsx`: Tela de seleção de modos de treinamento.
    - `Table.tsx`: Visualização da mesa de poker, pot, jogadores e apostas.
- `trainings/`: Diretório contendo os módulos isolados de treinamento:
    - `PotOddsTraining.tsx`: Treinamento de cálculo de Pot Odds.
    - `EVTraining.tsx`: Treinamento de cálculo de Valor Esperado (EV).
    - `SPRTraining.tsx`: Treinamento de cálculo de Stack-to-Pot Ratio (SPR).
- `App.css`: Estilização moderna e responsiva (Vanilla CSS).
- `index.css`: Estilos base e resets.
- `assets/`: Recursos visuais e estáticos:
    - `poker-table-svgrepo-com.svg`: Modelo visual da mesa de poker principal.
    - `poker-face-hero-svgrepo.svg`: Avatar do jogador (Hero).
    - `poker-face-vilain.svg`: Avatar do oponente (Villain).
    - `poker-chip-svgrepo-com.svg`: Ícone de ficha de poker.
    - `react.svg`: Logo padrão do React.
