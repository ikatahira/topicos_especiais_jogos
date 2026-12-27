// Prática de cada aula. O número é o da aula.
// Tipos de atividade: ordenar, classificar, completar, calcular e escolher.
// Em "completar", a resposta de cada lacuna fica entre colchetes.
const PRATICAS = {
  7: {
    atividades: [
      {
        id: "mda",
        tipo: "classificar",
        titulo: "Separe regra, comportamento e emoção",
        enunciado: "Leve cada exemplo para a camada certa do modelo MDA.",
        grupos: [
          { nome: "Mecânicas", dica: "O que o designer define", itens: ["Cada carta custa 2 de energia", "A partida dura 3 minutos", "Quem cai perde metade das moedas"] },
          { nome: "Dinâmicas", dica: "O que acontece durante o jogo", itens: ["Jogadores poupam recursos para o fim", "Os últimos se aliam contra o líder", "Todos evitam a borda do mapa"] },
          { nome: "Estéticas", dica: "O que o jogador sente", itens: ["Tensão nos segundos finais", "Orgulho de vencer um desafio", "Curiosidade pelo que há no mapa"] }
        ],
        explicacao: "As regras estão escritas no jogo. As dinâmicas só aparecem quando alguém joga, e as estéticas são a resposta emocional a elas."
      },
      {
        id: "olhares",
        tipo: "completar",
        titulo: "Complete os dois olhares",
        enunciado: "Sobram duas peças.",
        frases: [
          "O designer cria as [mecânicas] e, por meio delas, tenta provocar uma emoção.",
          "O jogador faz o caminho contrário: percebe primeiro a [estética].",
          "Entre as duas está a [dinâmica], que surge quando as regras funcionam com o jogador em ação."
        ],
        extras: ["narrativa", "interface"],
        explicacao: "Por isso a análise da aula parte da emoção do jogador e volta até as regras que a provocam."
      },
      {
        id: "prazeres",
        tipo: "classificar",
        titulo: "Que prazer o jogo oferece?",
        enunciado: "Ligue cada situação a um dos tipos de prazer do modelo.",
        grupos: [
          { nome: "Descoberta", dica: "Explorar o desconhecido", itens: ["Achar uma caverna fora do mapa", "Testar combinações para ver o que surge"] },
          { nome: "Expressão", dica: "Mostrar quem você é", itens: ["Decorar a própria casa", "Criar o visual do personagem"] },
          { nome: "Companheirismo", dica: "Estar com outras pessoas", itens: ["Combinar a estratégia com o clã", "Ajudar um amigo a passar de fase"] },
          { nome: "Submissão", dica: "Relaxar com um passatempo", itens: ["Combinar blocos no ônibus sem pensar muito"] }
        ],
        explicacao: "Um jogo costuma oferecer mais de um prazer. Os outros quatro são sensação, fantasia, narrativa e desafio."
      },
      {
        id: "mudancas",
        tipo: "escolher",
        titulo: "Mude uma regra e preveja o efeito",
        enunciado: "Escolha a resposta mais provável.",
        perguntas: [
          {
            texto: "Em um jogo de corrida, quem está atrás passa a receber itens melhores. O que muda na dinâmica?",
            opcoes: ["O líder abre vantagem com facilidade", "A corrida fica disputada até o fim", "Os itens deixam de ser usados"],
            certa: "A corrida fica disputada até o fim",
            porque: "A regra ajuda quem está perdendo e aproxima os jogadores. A emoção provável é tensão, mas o líder pode achar injusto."
          },
          {
            texto: "Você quer que os jogadores cooperem mais. Em qual camada você mexe diretamente?",
            opcoes: ["Nas mecânicas", "Nas dinâmicas", "Nas estéticas"],
            certa: "Nas mecânicas",
            porque: "O designer só controla as regras. A cooperação e a emoção são consequência delas."
          },
          {
            texto: "“Fiquei com medo de abrir a porta.” De qual camada o jogador está falando?",
            opcoes: ["Mecânica", "Dinâmica", "Estética"],
            certa: "Estética",
            porque: "É uma emoção. O passo seguinte da análise é achar a dinâmica e as regras que a provocam."
          }
        ]
      }
    ]
  }
};
