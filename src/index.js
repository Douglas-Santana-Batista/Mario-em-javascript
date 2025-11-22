const player1 = {
  NOME: "Mario",
  VELOCIDADE: 4,
  MANOBRABILIDADE: 3,
  PODER: 3,
  PONTOS: 0,
};

const player2 = {
  NOME: "Luigi",
  VELOCIDADE: 3,
  MANOBRABILIDADE: 4,
  PODER: 4,
  PONTOS: 0,
};

async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRamdomBlock() {
  let ranbom = Math.random();
  let result;

  switch (true) {
    case ranbom < 0.33:
      result = "reta";
      break;
    case ranbom < 0.66:
      result = "curva";
      break;
    default:
      result = "confronto";
      break;
  }

  return result;
}

async function verificarPontos(totalTestSkill1, totalTestSkill2, character1, character2) {
  if (totalTestSkill1 > totalTestSkill2) {
    console.log(`${character1.NOME} marcou um ponto`);
    character1.PONTOS++;
    console.log(`${character2.NOME} = ${character2.PONTOS} \n${character1.NOME} = ${character1.PONTOS}`);
  } else if (totalTestSkill2 > totalTestSkill1) {
    console.log(`${character2.NOME} marcou um ponto`);
    character2.PONTOS++;
    console.log(`${character2.NOME} = ${character2.PONTOS} \n${character1.NOME} = ${character1.PONTOS}`);
  } else if (totalTestSkill1 === totalTestSkill2) {
    console.log("empate");
  }
}

async function logRollResults(characterName, block, diceResult, attribute) {
  console.log(`${characterName} 🎲 rolou um dado de ${block} ${attribute} + ${diceResult} = ${attribute + diceResult}\n`);
}

async function playRaceIngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    let block = await getRamdomBlock();
    console.log(`🏁 rodada ${round}\n`);
    console.log(`🚨🏁 Bloco de ${block}\n`);

    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === "reta") {
      totalTestSkill1 = diceResult1 + character1.VELOCIDADE;
      totalTestSkill2 = diceResult2 + character2.VELOCIDADE;

      await logRollResults(character1.NOME, "velocidade", diceResult1, character1.VELOCIDADE);
      await logRollResults(character2.NOME, "velocidade", diceResult2, character2.VELOCIDADE);
      verificarPontos(totalTestSkill1, totalTestSkill2, character1, character2);
    }
    if (block === "curva") {
      totalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE;
      totalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE;

      await logRollResults(character1.NOME, "manobrabilidade", diceResult1, character1.MANOBRABILIDADE);
      await logRollResults(character2.NOME, "manibrabilidade", diceResult2, character2.MANOBRABILIDADE);
      verificarPontos(totalTestSkill1, totalTestSkill2, character1, character2);
    }
    if (block === "confronto") {
      let powerResult1 = diceResult1 + character1.PODER;
      let powerResult2 = diceResult2 + character2.PODER;

      console.log(`${character1.NOME} confrontou ${character2.NOME}! 🥊\n`);

      await logRollResults(character1.NOME, "poder", diceResult1, character1.PODER);
      await logRollResults(character2.NOME, "poder", diceResult2, character2.PODER);

      if (powerResult1 > powerResult2) {
        console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} perdeu um ponto 🐢`);
        character2.PONTOS--;
        console.log(`${character2.NOME} = ${character2.PONTOS} \n${character1.NOME} = ${character1.PONTOS}`);
      }

      if (powerResult2 > powerResult1) {
        console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} perdeu um ponto 🐢`);
        character1.PONTOS--;
        console.log(`${character2.NOME} = ${character2.PONTOS} \n${character1.NOME} = ${character1.PONTOS}`);
      }

      if (powerResult1 < 0) character1.PONTOS = 0;
      if (powerResult2 < 0) character2.PONTOS = 0;

      console.log(powerResult2 === powerResult1 ? "confronto empatado nenhum ponto foi marcado" : "");
    }

    console.log("-----------------------------------");
  }
}

async function declarewinner(character1, character2) {
  console.log("Resultado final: ");
  console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`);
  console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`);

  if (character1.PONTOS > character2.PONTOS) {
    console.log(`\n ${character1.NOME} venceu a corrida! Parabéns 🏆`);
  } else if (character2.PONTOS > character1.PONTOS) {
    console.log(`\n ${character2.NOME} venceu a corrida! Parabéns 🏆`);
  } else {
    console.log("A corrida terminou em empate");
  }
}

async function main() {
  console.log(`🚨🏁 Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`);

  await playRaceIngine(player1, player2);

  await declarewinner(player1, player2);
}

main();
