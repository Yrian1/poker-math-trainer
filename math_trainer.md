# Descricao
Um treinador da matematica relevante de poker, (pot odds, EV, SPR)

# Estrutura da interface

- tela principal com um botao chamado math trainer
## Botao math trainer
ao apertar direciona para uma segunda tela com os seguintes botoes:
1. Pot odds
2. Ev
3. SPR
- cada botao leva as respectivos treinamentos.

# descricao dos modos de treinamentos
- cada jogo de treinamento deve ter um botao voltar a tela inicial
## Pot odds
consiste na randomizacao de um valor de um pot, e de uma aposta com um campo a ser preenchido com o valor do pot odds calculado, entao deve ser retornado a porcentagem de precisao relativo a proximidade do valor inserido com o do valor real. entao um botao para partir para a proxima rodada, a principio esse treino consistirar de ate 10 rodadas de treinamento antes de automaticamente terminar.
## EV
formula de: EV = (Probabilidade de ganhar × Valor ganho) – (Probabilidade de perder × Valor perdido)
deve-se randomizar as variaveis e se ter um campo a inserir um valor, e o jogo devera retornar a proximidade com o resultado real, com ate 10 rodadas automaticas, e um botao de partir para a proxima rodada.
## SPR:
Fórmula: SPR = Pilha Efetiva ÷ Tamanho do Pote
randomize as variaveis e retorne a precisao de acordo com o valor inserido, seguindo o modelo dos outros modos de treinamento
