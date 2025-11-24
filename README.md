# 🏁 Mario Kart – Jogo de Texto em JavaScript (Node.js)

Este projeto é um jogo de corrida em texto inspirado no universo Mario Kart, desenvolvido em **JavaScript puro**, rodando totalmente no **Node.js**.

A mecânica é baseada em rodadas, testes de habilidade, confrontos e rolagem de dados — tudo direto no terminal.

---

## 🎮 Como funciona o jogo?

A corrida acontece entre **Mario** e **Luigi**, cada um com atributos próprios:

- **VELOCIDADE**
- **MANOBRABILIDADE**
- **PODER**
- **PONTOS**

A cada rodada, um tipo de bloco é sorteado:

- 🟦 **reta** → teste de velocidade  
- 🟧 **curva** → teste de manobrabilidade  
- 🟥 **confronto** → teste de poder  

O resultado depende da soma do **atributo** + **dado (1–6)**.

Confrontos podem até **tirar ponto** do adversário!

No final das rodadas, o vencedor é declarado pelo total de pontos.

---

## 🚀 Tecnologias usadas

- **Node.js**
- **JavaScript (ES6+)**
- `Math.random()` para simulação de dados e blocos

---

## 📦 Como instalar e executar

1. Clone o repositório:

```bash
git clone https://github.com/Douglas-Santana-Batista/Mario-em-javascript.git
