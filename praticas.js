// Prática de cada aula. O número é o da aula.
// Tipos de atividade: ordenar, classificar, completar, calcular e escolher.
// Em "completar", a resposta de cada lacuna fica entre colchetes.
const PRATICAS = {
  1: {
    atividades: [
      {
        id: "mapa",
        tipo: "classificar",
        titulo: "Emergente, tendência ou modismo?",
        enunciado: "Leve cada descrição para o conceito certo.",
        grupos: [
          { nome: "Tecnologia emergente", itens: ["Nova, ainda em amadurecimento, com usos em teste"] },
          { nome: "Tendência", itens: ["Mudança que cresce há anos em vários lugares"] },
          { nome: "Modismo", itens: ["Sobe rápido, com pouca evidência, e some"] }
        ],
        explicacao: "A mesma tecnologia pode mudar de lugar no mapa com o tempo. O que decide é a evidência."
      },
      {
        id: "evidencia",
        tipo: "classificar",
        titulo: "Que evidência sustenta?",
        enunciado: "Classifique cada argumento.",
        grupos: [
          {
            nome: "Evidência forte",
            itens: ["Relatório com método e amostra publicados", "Vários jogos lançados com a tecnologia"]
          },
          { nome: "Evidência fraca", itens: ["Um influenciador disse que é o futuro", "Vídeo de divulgação da própria empresa"] }
        ],
        explicacao: "Pergunte sempre quem ganha se você acreditar."
      },
      {
        id: "impacto",
        tipo: "escolher",
        titulo: "Pense no impacto",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual pergunta ajuda mais a escolher uma tecnologia para o projeto?",
            opcoes: ["Ela é a mais nova?", "O que ela melhora para o jogador?", "Ela está em todas as notícias?"],
            certa: "O que ela melhora para o jogador?",
            porque: "A tecnologia entra pela função, e não pela novidade."
          },
          {
            texto: "O que significa dizer que uma tecnologia é madura?",
            opcoes: ["Vai acabar logo", "Foi lançada há pouco tempo e cresce muito rápido", "Tem uso estável, documentação e profissionais"],
            certa: "Tem uso estável, documentação e profissionais",
            porque: "Uma tecnologia madura traz menos surpresas para o cronograma."
          }
        ]
      }
    ]
  },
  2: {
    video: {
      youtube: "jEvH-agr7pA",
      titulo: "O que é gamificação",
      duracao: "2 min 59 s",
      credito: "Ludos Pro",
      observe: "quais elementos de jogo aparecem na tela e que comportamento cada um incentiva?"
    },
    atividades: [
      {
        id: "conceitos",
        tipo: "classificar",
        titulo: "Separe os conceitos",
        enunciado: "Leve cada exemplo para o conceito certo.",
        grupos: [
          { nome: "Brincadeira", dica: "Livre, sem objetivo fixo", itens: ["Crianças fingindo que são astronautas"] },
          {
            nome: "Jogo sério",
            dica: "Jogo completo com fim educativo ou de treino",
            itens: ["Simulador para treinar bombeiros"]
          },
          {
            nome: "Aprendizagem baseada em jogos",
            dica: "Usa um jogo para ensinar",
            itens: ["Aula de história com um jogo de estratégia"]
          },
          { nome: "Gamificação", dica: "Elementos de jogo fora do jogo", itens: ["Aplicativo de idiomas com sequência de dias"] }
        ],
        explicacao: "Na gamificação, a pessoa continua fazendo a atividade real, como estudar ou caminhar."
      },
      {
        id: "duolingo",
        tipo: "classificar",
        titulo: "O que cada elemento incentiva?",
        enunciado: "Ligue o elemento do aplicativo de idiomas ao comportamento.",
        grupos: [
          { nome: "Voltar todo dia", itens: ["Sequência de dias"] },
          { nome: "Fazer mais lições na semana", itens: ["Liga com outros usuários"] },
          { nome: "Terminar a lição", itens: ["Barra de progresso na tela"] },
          { nome: "Rever o que errou", itens: ["Exercícios de revisão"] }
        ],
        explicacao: "Todo elemento também tem um risco. A sequência, por exemplo, pode virar culpa."
      },
      {
        id: "limites",
        tipo: "escolher",
        titulo: "Evite o erro comum",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Uma escola colocou pontos em tudo e nada mudou. Qual é a causa provável?",
            opcoes: ["Os pontos valiam pouco e deveriam ser dobrados", "Os pontos não estavam ligados a um objetivo", "Os alunos não gostam de jogos"],
            certa: "Os pontos não estavam ligados a um objetivo",
            porque: "Comece pelo comportamento desejado e só depois escolha o elemento."
          },
          {
            texto: "Quando a gamificação não resolve?",
            opcoes: [
              "Quando o problema é outro, como um sistema que trava",
              "Quando o público é adulto",
              "Quando a atividade não permite criar um ranking entre as pessoas"
            ],
            certa: "Quando o problema é outro, como um sistema que trava",
            porque: "Medalha não conserta um processo ruim."
          }
        ]
      }
    ]
  },
  3: {
    atividades: [
      {
        id: "necessidades",
        tipo: "classificar",
        titulo: "Qual necessidade é atendida?",
        enunciado: "Leve cada decisão de design para a necessidade psicológica.",
        grupos: [
          { nome: "Autonomia", dica: "Escolher", itens: ["Três caminhos para a mesma missão", "Criar o próprio visual"] },
          {
            nome: "Competência",
            dica: "Sentir que melhora",
            itens: ["Tutorial que ensina jogando", "Repetição rápida depois do erro"]
          },
          { nome: "Vínculo", dica: "Pertencer", itens: ["Missão que só se vence em dupla", "Mandar um presente a um amigo"] }
        ],
        explicacao: "As três vêm da teoria da autodeterminação, de Deci e Ryan."
      },
      {
        id: "fluxo",
        tipo: "completar",
        titulo: "Complete a teoria do fluxo",
        enunciado: "Sobram duas peças.",
        frases: [
          "Quando o desafio é muito maior que a habilidade, surge a [ansiedade].",
          "Quando a habilidade é muito maior que o desafio, surge o [tédio].",
          "O fluxo pede metas claras e [feedback] imediato."
        ],
        extras: ["anúncio", "sorte"],
        explicacao: "A curva de dificuldade sobe junto com a habilidade, com momentos de descanso."
      },
      {
        id: "recompensa",
        tipo: "escolher",
        titulo: "Preveja o efeito",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Crianças que já gostavam de desenhar passam a ganhar prêmio por desenho. O que pode acontecer quando o prêmio acaba?",
            opcoes: ["Elas desenharem menos do que antes", "Elas desenharem para sempre", "Elas desenharem com mais cuidado do que antes"],
            certa: "Elas desenharem menos do que antes",
            porque: "A recompensa esperada pode enfraquecer a motivação intrínseca."
          },
          {
            texto: "O jogador morre dez vezes no mesmo ponto e desiste. Qual mudança ajuda mais?",
            opcoes: [
              "Dar uma medalha a cada derrota, para ele se sentir recompensado",
              "Mostrar o que ele errou e reduzir um pouco o salto de dificuldade",
              "Tirar todos os desafios"
            ],
            certa: "Mostrar o que ele errou e reduzir um pouco o salto de dificuldade",
            porque: "A pessoa precisa entender como melhorar."
          }
        ]
      }
    ]
  },
  4: {
    video: {
      youtube: "ZjKE4sfCySk",
      titulo: "Os perfis de jogadores de Bartle",
      duracao: "2 min 57 s",
      credito: "Prof. Victor Moreira",
      observe: "em que quadrante do gráfico você se encaixa?"
    },
    atividades: [
      {
        id: "bartle",
        tipo: "classificar",
        titulo: "Reconheça o perfil",
        enunciado: "Leve cada comportamento para um tipo de Bartle.",
        grupos: [
          { nome: "Conquistador", itens: ["Quer completar 100% do jogo"] },
          { nome: "Explorador", itens: ["Procura passagens secretas e testa limites"] },
          { nome: "Socializador", itens: ["Entra para conversar com o grupo"] },
          { nome: "Predador", itens: ["Gosta de vencer e provocar outros jogadores"] }
        ],
        explicacao: "A classificação nasceu em mundos virtuais multijogador. A mesma pessoa pode mudar de perfil conforme o jogo e o dia."
      },
      {
        id: "perguntas",
        tipo: "classificar",
        titulo: "Pergunta aberta ou induzida?",
        enunciado: "Classifique cada pergunta de entrevista.",
        grupos: [
          {
            nome: "Aberta",
            dica: "Deixa a pessoa contar",
            itens: ["Conte como foi a última vez que você jogou", "O que faz você parar de jogar?"]
          },
          {
            nome: "Induzida",
            dica: "Sugere a resposta",
            itens: ["Você também acha esse jogo ótimo?", "Você odeia anúncios, não é?"]
          }
        ],
        explicacao: "Depois da resposta, pergunte “por quê?” e anote com as palavras da pessoa."
      },
      {
        id: "persona",
        tipo: "ordenar",
        titulo: "Crie a persona",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Explicar o objetivo e pedir consentimento",
          "Entrevistar pessoas com hábitos diferentes",
          "Agrupar respostas parecidas",
          "Escrever a persona com base nos grupos",
          "Definir o que ela exige do protótipo"
        ],
        explicacao: "Se a persona vier antes das entrevistas, ela só vai mostrar o que a equipe imaginava."
      }
    ]
  },
  5: {
    atividades: [
      {
        id: "loop",
        tipo: "ordenar",
        titulo: "Monte o ciclo de jogo",
        enunciado: "O jogo é de mineração. Coloque as partes do ciclo na ordem.",
        itens: [
          "Ação: cavar a pedra",
          "Resposta: a pedra quebra com som e partículas",
          "Recompensa: cai um cristal",
          "Novo objetivo: juntar cristais para uma picareta melhor"
        ],
        explicacao: "Com a picareta nova, o jogador volta à ação e alcança pedras mais duras."
      },
      {
        id: "partes",
        tipo: "classificar",
        titulo: "Que parte do jogo é esta?",
        enunciado: "Classifique cada elemento.",
        grupos: [
          { nome: "Regra", itens: ["Só é possível carregar três itens"] },
          { nome: "Ação", itens: ["Pular"] },
          { nome: "Objetivo", itens: ["Chegar ao topo da torre"] },
          { nome: "Recurso", itens: ["Energia", "Madeira"] }
        ],
        explicacao: "Se você trocar o tema e as regras continuarem iguais, o jogo por baixo é o mesmo."
      },
      {
        id: "prototipo",
        tipo: "escolher",
        titulo: "Teste em papel",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Por que começar com protótipo em papel?",
            opcoes: ["Para testar regras com rapidez e pouco custo", "Para definir a arte final", "Para dispensar o teste com jogadores no digital"],
            certa: "Para testar regras com rapidez e pouco custo",
            porque: "Mudar uma regra no papel leva um minuto."
          },
          {
            texto: "No teste, o jogador entendeu errado uma regra. O que você faz?",
            opcoes: ["Explica na hora, para não perder o teste", "Observa, anota e só depois ajusta", "Troca o jogador"],
            certa: "Observa, anota e só depois ajusta",
            porque: "Você não estará ao lado de quem comprar o jogo."
          },
          {
            texto: "Qual escolha tem consequência?",
            opcoes: ["Trocar a cor do menu", "Gastar a poção agora ou guardar para o chefe", "Escolher entre duas portas que levam à mesma sala"],
            certa: "Gastar a poção agora ou guardar para o chefe",
            porque: "Uma boa escolha faz o jogador ganhar algo e abrir mão de outra coisa."
          }
        ]
      }
    ]
  },
  6: {
    atividades: [
      {
        id: "feedback",
        tipo: "classificar",
        titulo: "Acelera ou freia?",
        enunciado: "Classifique cada regra pelo tipo de feedback do sistema.",
        grupos: [
          {
            nome: "Positivo",
            dica: "Quem está na frente avança mais",
            itens: ["Cada vitória dá uma arma mais forte", "Quem tem mais terras recebe mais ouro"]
          },
          {
            nome: "Negativo",
            dica: "Aproxima os jogadores",
            itens: ["O último colocado recebe itens melhores", "O líder vira alvo de todos"]
          }
        ],
        explicacao: "Positivo e negativo não querem dizer bom e ruim. O positivo encerra a partida, e o negativo mantém a disputa."
      },
      {
        id: "ciclos",
        tipo: "classificar",
        titulo: "Curto, médio ou longo?",
        enunciado: "Classifique os ciclos de um aplicativo de corrida.",
        grupos: [
          { nome: "Curto", dica: "Segundos ou minutos", itens: ["Ver o ritmo durante a corrida"] },
          { nome: "Médio", dica: "Dias ou uma semana", itens: ["Cumprir a meta semanal"] },
          { nome: "Longo", dica: "Meses", itens: ["Preparar-se para uma prova de 10 km"] }
        ],
        explicacao: "Um sistema só com ciclos curtos cansa. Só com ciclos longos, desanima."
      },
      {
        id: "risco",
        tipo: "escolher",
        titulo: "Avalie a mudança",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Uma equipe ganhou a primeira rodada e ficou impossível de alcançar. Como se chama isso?",
            opcoes: ["Ciclo médio", "Ciclo curto de recompensa", "Efeito dominó (snowball)"],
            certa: "Efeito dominó (snowball)",
            porque: "Uma saída é reduzir o prêmio de cada rodada ou ajudar quem está atrás."
          },
          {
            texto: "O aplicativo quer mostrar o mapa da corrida para todos. Qual é o risco?",
            opcoes: ["Revelar onde a pessoa mora", "Gastar mais tinta", "Deixar o ranking mais curto"],
            certa: "Revelar onde a pessoa mora",
            porque: "O padrão deve ser o mais privado. A pessoa escolhe o que abrir."
          }
        ]
      }
    ]
  },
  7: {
    video: {
      arquivo: "media/mda.mp4",
      capa: "media/mda.jpg",
      titulo: "Modelo MDA: como uma regra vira emoção",
      duracao: "56 segundos, sem som",
      observe: "o que muda no comportamento dos jogadores quando a regra muda?"
    },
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
  },
  8: {
    atividades: [
      {
        id: "teste",
        tipo: "classificar",
        titulo: "Faz, diz ou sente?",
        enunciado: "Classifique cada registro de um teste.",
        grupos: [
          { nome: "Faz", itens: ["Voltou três vezes à mesma sala"] },
          { nome: "Diz", itens: ["“Não entendi para onde ir”"] },
          { nome: "Sente", itens: ["Relatou frustração na entrevista"] }
        ],
        explicacao: "Às vezes a pessoa diz que gostou, mas para de jogar. Compare os três."
      },
      {
        id: "reforco",
        tipo: "classificar",
        titulo: "Que recurso reforça a emoção?",
        enunciado: "Ligue cada recurso à emoção mais provável.",
        grupos: [
          { nome: "Tensão", itens: ["Som de coração acelerando"] },
          { nome: "Conquista", itens: ["Música que cresce quando o chefe cai"] },
          { nome: "Calma", itens: ["Cores suaves e movimento lento"] },
          { nome: "Surpresa", itens: ["Silêncio cortado por uma porta que abre"] }
        ],
        explicacao: "Arte, som e resposta tátil reforçam a dinâmica, mas não a substituem."
      },
      {
        id: "emergente",
        tipo: "escolher",
        titulo: "Observe o inesperado",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Jogadores usam uma granada para subir em telhados, algo que ninguém previu. O que é isso?",
            opcoes: ["Erro de tradução", "Mecânica planejada pelo designer", "Comportamento emergente"],
            certa: "Comportamento emergente",
            porque: "Ele surge da combinação de regras. A equipe pode corrigir ou abraçar a ideia."
          },
          {
            texto: "Qual pergunta fazer depois do teste?",
            opcoes: ["Você sentiu medo no corredor escuro, certo?", "O jogo é bom, não é?", "Como você se sentiu na última rodada?"],
            certa: "Como você se sentiu na última rodada?",
            porque: "Não revele a emoção que você pretendia provocar."
          }
        ]
      }
    ]
  },
  9: {
    atividades: [
      {
        id: "funcao",
        tipo: "classificar",
        titulo: "Dê função ao elemento",
        enunciado: "Ligue cada necessidade ao elemento que a atende.",
        grupos: [
          { nome: "Barra de progresso", itens: ["Mostrar quanto falta"] },
          { nome: "Missão", itens: ["Dar um próximo passo claro"] },
          { nome: "Medalha", itens: ["Reconhecer algo importante"] },
          { nome: "Avatar", itens: ["Dar identidade à pessoa"] }
        ],
        explicacao: "Se um elemento não tem função, retire. Menos elementos deixam o sistema mais claro."
      },
      {
        id: "recompensas",
        tipo: "classificar",
        titulo: "Que recompensa é esta?",
        enunciado: "Classifique cada exemplo.",
        grupos: [
          { nome: "Fixa", dica: "Já se sabe o que vem", itens: ["10 pontos a cada tarefa"] },
          { nome: "Variável", dica: "O valor muda", itens: ["Baú com itens sorteados"] },
          { nome: "Inesperada", dica: "Ninguém esperava", itens: ["Agradecimento surpresa por ajudar um colega"] }
        ],
        explicacao: "A recompensa variável prende mais a atenção e, por isso, exige mais cuidado ético."
      },
      {
        id: "abuso",
        tipo: "escolher",
        titulo: "Tente burlar a regra",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Regra: “um ponto por comentário no fórum”. O que vai acontecer?",
            opcoes: ["Comentários mais profundos", "Ninguém comenta", "Muitos comentários vazios"],
            certa: "Muitos comentários vazios",
            porque: "Premie a qualidade, por exemplo, quando um colega marca a resposta como útil."
          },
          {
            texto: "O ranking geral desanimou metade da turma. Qual alternativa ajuda?",
            opcoes: [
              "Mostrar o ranking todos os dias, para dar mais chances de subir",
              "Cada pessoa compara o resultado com o da própria semana anterior",
              "Dobrar os pontos do primeiro"
            ],
            certa: "Cada pessoa compara o resultado com o da própria semana anterior",
            porque: "O progresso pessoal mantém a meta possível para todos."
          },
          {
            texto: "O que não pode faltar no começo da experiência (onboarding)?",
            opcoes: [
              "Uma primeira vitória rápida que ensine a usar",
              "Todas as regras em um texto longo",
              "Um cadastro completo antes de mostrar o aplicativo"
            ],
            certa: "Uma primeira vitória rápida que ensine a usar",
            porque: "A pessoa aprende fazendo."
          }
        ]
      }
    ]
  },
  10: {
    atividades: [
      {
        id: "padroes",
        tipo: "classificar",
        titulo: "Reconheça o padrão manipulativo",
        enunciado: "Leve cada situação para o padrão certo.",
        grupos: [
          { nome: "Urgência falsa", itens: ["Contador que reinicia sempre que chega a zero"] },
          { nome: "Custo oculto", itens: ["Taxa que só aparece na última tela"] },
          { nome: "Dificuldade para sair", itens: ["Cancelar só por telefone"] },
          { nome: "Culpa", itens: ["Botão “não, prefiro continuar perdendo”"] }
        ],
        explicacao: "Se a pessoa entendesse tudo antes, ainda escolheria o mesmo? Se não, há manipulação."
      },
      {
        id: "limite",
        tipo: "classificar",
        titulo: "Persuasão, manipulação ou coerção?",
        enunciado: "Classifique cada caso.",
        grupos: [
          { nome: "Persuasão", dica: "Informa e deixa escolher", itens: ["Lembrete que a pessoa ativou"] },
          { nome: "Manipulação", dica: "Esconde ou distorce", itens: ["Opção paga já marcada, em letra miúda"] },
          { nome: "Coerção", dica: "Tira a escolha", itens: ["Funcionário punido se não participar"] }
        ],
        explicacao: "A diferença está na informação e na liberdade de dizer não."
      },
      {
        id: "leis",
        tipo: "completar",
        titulo: "Complete a proteção",
        enunciado: "Sobram duas peças.",
        frases: [
          "O ECA Digital é a Lei nº [15.211/2025] e protege crianças e adolescentes.",
          "A lei que trata dos dados pessoais é a [LGPD].",
          "Ferramentas de [controle parental] ajudam a família a acompanhar o uso."
        ],
        extras: ["14.852/2024", "NBR 6023"],
        explicacao: "A Lei nº 14.852/2024 é o Marco Legal dos Games."
      },
      {
        id: "solucao",
        tipo: "escolher",
        titulo: "Proponha a correção",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O aplicativo manda dez avisos por dia para o usuário voltar. Qual correção respeita mais a autonomia?",
            opcoes: [
              "Deixar a pessoa escolher quantos avisos quer",
              "Mandar os dez avisos juntos, no começo do dia",
              "Trocar o texto por um mais triste"
            ],
            certa: "Deixar a pessoa escolher quantos avisos quer",
            porque: "O controle fica com o usuário."
          },
          {
            texto: "Sair do sistema de selos é mais difícil que entrar. O que fazer?",
            opcoes: [
              "Avisar que os selos serão perdidos para sempre",
              "Deixar a saída no mesmo lugar e com os mesmos passos",
              "Esconder o botão"
            ],
            certa: "Deixar a saída no mesmo lugar e com os mesmos passos",
            porque: "Entrar e sair precisam ter o mesmo esforço."
          }
        ]
      }
    ]
  },
  11: {
    video: {
      youtube: "XzLUcTLMqks",
      titulo: "A gamificação na educação",
      duracao: "2 min 23 s",
      credito: "Alexsandro Sunaga",
      observe: "que características da gamificação já aparecem nas suas aulas?"
    },
    atividades: [
      {
        id: "alinhar",
        tipo: "ordenar",
        titulo: "Planeje pelo aprendizado",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Definir o que o estudante deve aprender",
          "Decidir como verificar se aprendeu",
          "Criar a atividade",
          "Escolher os elementos de jogo",
          "Escolher a plataforma"
        ],
        explicacao: "A plataforma vem por último. Quando ela vem primeiro, o objetivo se perde."
      },
      {
        id: "plataformas",
        tipo: "classificar",
        titulo: "Combine a proposta",
        enunciado: "Ligue cada necessidade à plataforma mais próxima da proposta.",
        grupos: [
          { nome: "Kahoot!", itens: ["Perguntas rápidas com a turma toda ao vivo"] },
          { nome: "Genially", itens: ["Imagem interativa com pistas para clicar"] },
          { nome: "Minecraft Education", itens: ["Construir um modelo em um mundo 3D"] }
        ],
        explicacao: "Confira sempre a versão gratuita, a acessibilidade e os dados que a plataforma coleta dos estudantes."
      },
      {
        id: "incluir",
        tipo: "escolher",
        titulo: "Inclua todo mundo",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Um quiz dá mais pontos a quem responde primeiro. Quem pode sair prejudicado?",
            opcoes: ["Quem sabe a resposta", "Quem terminou de estudar o conteúdo antes", "Quem precisa de mais tempo para ler"],
            certa: "Quem precisa de mais tempo para ler",
            porque: "Desligue a pontuação por tempo quando a velocidade não for o objetivo."
          },
          {
            texto: "O aluno errou. Qual feedback ensina mais?",
            opcoes: ["Mostrar a letra da resposta certa e passar logo para a próxima", "Tirar pontos", "Explicar por que a opção não serve e deixar tentar de novo"],
            certa: "Explicar por que a opção não serve e deixar tentar de novo",
            porque: "O erro faz parte do processo."
          },
          {
            texto: "O que é prática espaçada?",
            opcoes: ["Rever o conteúdo em dias diferentes", "Estudar tudo na véspera", "Dividir o conteúdo entre vários colegas"],
            certa: "Rever o conteúdo em dias diferentes",
            porque: "Lembrar depois de um intervalo fortalece a memória."
          }
        ]
      }
    ]
  },
  12: {
    atividades: [
      {
        id: "missao",
        tipo: "classificar",
        titulo: "Monte a missão",
        enunciado: "A atividade ensina frações. Leve cada item para a parte certa.",
        grupos: [
          { nome: "Objetivo de aprendizagem", itens: ["Somar frações com o mesmo denominador"] },
          { nome: "Narrativa", itens: ["A pizzaria perdeu as receitas"] },
          { nome: "Missão", itens: ["Refazer três pedidos com as fatias certas"] },
          { nome: "Apoio", itens: ["Cartão com um exemplo resolvido"] }
        ],
        explicacao: "Se você retirar a narrativa, o objetivo ainda precisa fazer sentido."
      },
      {
        id: "guia",
        tipo: "ordenar",
        titulo: "Escreva o guia do professor",
        enunciado: "Coloque as partes na ordem de uso.",
        itens: [
          "Objetivo e público",
          "Materiais e tempo",
          "Como explicar as regras",
          "O que observar durante a atividade",
          "Perguntas para fechar a conversa"
        ],
        explicacao: "Teste o guia: outra equipe consegue aplicar sem falar com você?"
      },
      {
        id: "indicadores",
        tipo: "escolher",
        titulo: "Meça o que importa",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Todos participaram, mas ninguém aprendeu a somar frações. O que melhorou?",
            opcoes: ["Só a participação", "A aprendizagem", "A aprendizagem e a participação"],
            certa: "Só a participação",
            porque: "Acompanhe os dois indicadores separadamente."
          },
          {
            texto: "A internet caiu no meio da atividade. O que resolve?",
            opcoes: ["Cancelar a aula", "Esperar a conexão voltar e apressar o final", "A versão em papel preparada antes"],
            certa: "A versão em papel preparada antes",
            porque: "A alternativa sem internet também ajuda quem não tem aparelho."
          }
        ]
      }
    ]
  },
  13: {
    video: {
      youtube: "ClIJEUat_CY",
      titulo: "A gamificação nas empresas",
      duracao: "1 min 21 s",
      credito: "Firjan SENAI, vídeo antigo",
      observe: "os números citados são uma previsão ou um resultado medido?"
    },
    atividades: [
      {
        id: "indicador",
        tipo: "classificar",
        titulo: "Negócio ou participação?",
        enunciado: "Classifique cada indicador de um programa de segurança no trabalho.",
        grupos: [
          {
            nome: "De negócio",
            dica: "O resultado que a empresa busca",
            itens: ["Queda no número de acidentes", "Menos dias de afastamento"]
          },
          {
            nome: "De participação",
            dica: "O uso do sistema",
            itens: ["Pessoas que entraram no aplicativo", "Medalhas distribuídas"]
          }
        ],
        explicacao: "Participação alta com acidentes iguais quer dizer que o sistema diverte, mas não resolve."
      },
      {
        id: "riscos",
        tipo: "classificar",
        titulo: "Reconheça o risco",
        enunciado: "Ligue cada situação ao risco.",
        grupos: [
          { nome: "Vigilância", itens: ["O chefe vê cada pausa em tempo real"] },
          { nome: "Pressão", itens: ["O ranking decide quem fica na empresa"] },
          { nome: "Exclusão", itens: ["A meta é impossível para quem trabalha meio período"] }
        ],
        explicacao: "A participação deve ser voluntária, e os dados, usados só para o que foi combinado."
      },
      {
        id: "caso",
        tipo: "escolher",
        titulo: "Analise o caso",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O setor de vendas ganhou um ranking individual, e os colegas pararam de se ajudar. Qual mudança testar?",
            opcoes: ["Prêmio maior para o primeiro", "Ranking atualizado a cada minuto", "Metas de equipe"],
            certa: "Metas de equipe",
            porque: "A regra premiava competir, e foi isso que apareceu."
          },
          {
            texto: "O relatório de sucesso foi escrito pela empresa que vende o sistema. Como usar?",
            opcoes: ["Como prova, porque a empresa conhece o sistema", "Com cautela, procurando outra fonte", "Descartar sem ler"],
            certa: "Com cautela, procurando outra fonte",
            porque: "Quem vende tem interesse em mostrar só o que deu certo."
          }
        ]
      }
    ]
  },
  14: {
    atividades: [
      {
        id: "causa",
        tipo: "classificar",
        titulo: "Causa ou sintoma?",
        enunciado: "Os funcionários não terminam o treinamento on-line. Classifique cada observação.",
        grupos: [
          { nome: "Sintoma", dica: "O que se vê", itens: ["Só 20% concluem o curso"] },
          {
            nome: "Causa possível",
            dica: "O que explica",
            itens: ["Os vídeos têm duas horas", "Não há tempo reservado no expediente"]
          },
          { nome: "Solução apressada", itens: ["Dar medalha para quem terminar"] }
        ],
        explicacao: "Uma medalha não cria tempo no expediente. Trate a causa primeiro."
      },
      {
        id: "piloto",
        tipo: "ordenar",
        titulo: "Planeje o piloto",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Definir um objetivo que possa ser medido",
          "Escolher um grupo pequeno",
          "Medir a situação atual",
          "Aplicar o piloto",
          "Comparar com o começo",
          "Decidir se para, ajusta ou amplia"
        ],
        explicacao: "Sem medir antes, não há como mostrar que mudou."
      },
      {
        id: "objetivo",
        tipo: "escolher",
        titulo: "Escreva um bom objetivo",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual objetivo pode ser medido?",
            opcoes: ["Deixar os funcionários muito mais engajados até o fim do ano", "Melhorar o clima", "Aumentar a conclusão do curso de 20% para 40% em dois meses"],
            certa: "Aumentar a conclusão do curso de 20% para 40% em dois meses",
            porque: "Ele tem indicador, valor e prazo."
          },
          {
            texto: "Quando interromper o piloto?",
            opcoes: ["Quando alguém enjoar", "Só no fim do prazo, mesmo que alguém seja prejudicado", "Quando o critério combinado no início for atingido"],
            certa: "Quando o critério combinado no início for atingido",
            porque: "O critério definido antes evita insistir por orgulho."
          },
          {
            texto: "Você quer mostrar o projeto no portfólio. O que fazer com o nome do cliente?",
            opcoes: ["Publicar tudo", "Pedir autorização ou retirar os dados", "Trocar o logotipo e manter os resultados e os nomes"],
            certa: "Pedir autorização ou retirar os dados",
            porque: "Dados confidenciais incluem números internos."
          }
        ]
      }
    ]
  },
  15: {
    atividades: [
      {
        id: "octalysis",
        tipo: "classificar",
        titulo: "Encontre o motivador",
        enunciado: "Ligue cada exemplo a um motivador do Octalysis.",
        grupos: [
          { nome: "Significado", itens: ["Cada caminhada planta uma árvore"] },
          { nome: "Realização", itens: ["Subir de nível após um desafio"] },
          { nome: "Posse", itens: ["Montar a própria coleção"] },
          { nome: "Influência social", itens: ["Ver que os amigos já participam"] },
          { nome: "Escassez", itens: ["Só 100 vagas nesta semana"] },
          { nome: "Perda", itens: ["Sua sequência acaba hoje"] }
        ],
        explicacao: "Os outros dois são criatividade e imprevisibilidade."
      },
      {
        id: "chapeu",
        tipo: "classificar",
        titulo: "White hat ou black hat?",
        enunciado: "Classifique cada estratégia.",
        grupos: [
          {
            nome: "White hat",
            dica: "Dá sensação de controle",
            itens: ["Criar algo e receber opiniões", "Contribuir para uma causa"]
          },
          {
            nome: "Black hat",
            dica: "Cria urgência ou ansiedade",
            itens: ["Oferta que some em dez minutos", "Medo de perder o progresso"]
          }
        ],
        explicacao: "A pressão traz resposta rápida, mas cansa. Sistemas duradouros se apoiam mais no lado positivo."
      },
      {
        id: "fases",
        tipo: "ordenar",
        titulo: "Ordene a jornada",
        enunciado: "Coloque as fases do usuário na ordem.",
        itens: [
          "Descoberta: por que experimentar?",
          "Integração: como se usa?",
          "Rotina: o que faço todo dia?",
          "Longo prazo: por que continuo aqui?"
        ],
        explicacao: "O motivador que atrai no primeiro dia raramente é o que mantém a pessoa depois de um ano."
      },
      {
        id: "critica",
        tipo: "escolher",
        titulo: "Use o modelo com crítica",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Duas equipes deram notas diferentes ao mesmo produto. O que isso mostra?",
            opcoes: ["Que uma das equipes não entendeu o produto", "Que as notas dependem da interpretação", "Que o produto mudou"],
            certa: "Que as notas dependem da interpretação",
            porque: "O modelo ajuda a conversar, mas não é uma medida exata."
          },
          {
            texto: "Qual melhoria reduz a pressão?",
            opcoes: [
              "Permitir pausar a sequência nas férias",
              "Avisar mais vezes que ela vai acabar",
              "Cobrar para recuperar a sequência"
            ],
            certa: "Permitir pausar a sequência nas férias",
            porque: "A pessoa mantém o progresso e a autonomia."
          }
        ]
      }
    ]
  },
  16: {
    atividades: [
      {
        id: "estados",
        tipo: "classificar",
        titulo: "Reconheça o estado da tela",
        enunciado: "Ligue cada tela ao estado.",
        grupos: [
          { nome: "Progresso", itens: ["“Etapa 2 de 4”"] },
          { nome: "Sucesso", itens: ["“Missão enviada!”"] },
          { nome: "Erro", itens: ["“Sem conexão. Tentar de novo”"] },
          { nome: "Vazio", itens: ["“Você ainda não tem missões. Comece por aqui”"] }
        ],
        explicacao: "As telas de erro e de vazio costumam ser esquecidas, e são as que mais deixam o usuário perdido."
      },
      {
        id: "tarefas",
        tipo: "classificar",
        titulo: "Tarefa boa ou ruim?",
        enunciado: "Classifique cada instrução para um teste de uso.",
        grupos: [
          {
            nome: "Boa",
            dica: "Dá um objetivo",
            itens: ["Você quer ver quantos pontos tem. Mostre como faria", "Entre em uma missão com um amigo"]
          },
          { nome: "Ruim", dica: "Entrega o caminho", itens: ["Clique no botão azul do canto", "Abra o menu e escolha Pontos"] }
        ],
        explicacao: "Durante o teste, não ajude. Peça que a pessoa pense em voz alta."
      },
      {
        id: "prioridade",
        tipo: "ordenar",
        titulo: "Priorize os problemas",
        enunciado: "Coloque os problemas do mais urgente para o menos urgente.",
        itens: [
          "Ninguém consegue concluir o cadastro",
          "Metade não acha a lista de missões",
          "Um ícone gera dúvida em uma pessoa",
          "O tom de roxo não agrada a um colega"
        ],
        explicacao: "Primeiro vem o que impede o uso, depois o que atrapalha muita gente e, por último, o gosto."
      },
      {
        id: "acesso",
        tipo: "escolher",
        titulo: "Revise a acessibilidade",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O botão de confirmar tem o tamanho de um grão de arroz. O que mudar?",
            opcoes: ["Usar uma cor mais forte", "Colocar um som", "Aumentar a área de toque"],
            certa: "Aumentar a área de toque",
            porque: "Alvos pequenos geram erro, principalmente no celular e em movimento."
          },
          {
            texto: "Cinco pessoas testaram e quatro travaram no mesmo lugar. O que fazer?",
            opcoes: ["Chamar mais cinquenta antes de mexer", "Escrever um manual", "Corrigir e testar de novo"],
            certa: "Corrigir e testar de novo",
            porque: "Poucos usuários já revelam os problemas mais comuns."
          }
        ]
      }
    ]
  },
  17: {
    atividades: [
      {
        id: "painel",
        tipo: "calcular",
        titulo: "Calcule o painel",
        enunciado: "Dados simulados de um jogo.",
        dados: [
          ["Usuários ativos no dia (DAU)", "1.200"],
          ["Usuários ativos no mês (MAU)", "6.000"],
          ["Instalações no dia 0", "600"],
          ["Voltaram no 7º dia", "90"],
          ["Iniciaram a fase 3", "500"],
          ["Terminaram a fase 3", "350"]
        ],
        campos: [
          { rotulo: "Fidelidade (stickiness)", resposta: 20, depois: "%" },
          { rotulo: "Retenção D7", resposta: 15, depois: "%" },
          { rotulo: "Conclusão da fase 3", resposta: 70, depois: "%" }
        ],
        explicacao: "Fidelidade de 20% significa que, em média, um em cada cinco usuários do mês joga em um dia qualquer."
      },
      {
        id: "decisao",
        tipo: "ordenar",
        titulo: "Da pergunta à decisão",
        enunciado: "Coloque o raciocínio na ordem.",
        itens: [
          "Pergunta: por que param na fase 3?",
          "Hipótese: o chefe é difícil demais",
          "Métrica: tentativas antes de desistir",
          "Resultado: a maioria desiste após 8 tentativas",
          "Decisão: ajustar o chefe e medir de novo"
        ],
        explicacao: "Sem hipótese, qualquer número parece explicar tudo."
      },
      {
        id: "coortes",
        tipo: "escolher",
        titulo: "Leia com cuidado",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O que é uma coorte?",
            opcoes: ["O total de jogadores ativos em um dia", "Um tipo de gráfico de pizza", "Um grupo que começou no mesmo período"],
            certa: "Um grupo que começou no mesmo período",
            porque: "Comparar coortes mostra se os jogadores novos ficam mais que os antigos."
          },
          {
            texto: "O jogo passou de 1 milhão de downloads, mas quase ninguém volta. O que é o número de downloads?",
            opcoes: ["A melhor prova de que o jogo agrada", "A retenção", "Uma métrica de vaidade neste caso"],
            certa: "Uma métrica de vaidade neste caso",
            porque: "Ele não mostra se as pessoas gostaram."
          },
          {
            texto: "Você pensa em coletar a localização dos jogadores “para o futuro”. O que fazer?",
            opcoes: ["Não coletar, porque não há uso definido", "Coletar agora e decidir o uso depois", "Coletar sem avisar"],
            certa: "Não coletar, porque não há uso definido",
            porque: "A LGPD pede finalidade e coleta mínima."
          }
        ]
      }
    ]
  },
  18: {
    video: {
      youtube: "b1FePpQMG8Q",
      titulo: "O que é teste A/B",
      duracao: "2 min 56 s",
      credito: "Stone",
      observe: "por que mudar só um elemento de cada vez?"
    },
    atividades: [
      {
        id: "taxas",
        tipo: "calcular",
        titulo: "Compare os grupos",
        enunciado: "São os dados simulados da aula.",
        dados: [["Controle (A)", "120 conversões em 1.000"], ["Variante (B)", "150 conversões em 1.000"]],
        campos: [
          { rotulo: "Taxa do grupo A", resposta: 12, depois: "%" },
          { rotulo: "Taxa do grupo B", resposta: 15, depois: "%" },
          { rotulo: "Diferença absoluta", resposta: 3, depois: "pontos percentuais" },
          { rotulo: "Diferença relativa", resposta: 25, depois: "%" }
        ],
        explicacao: "As duas diferenças estão certas, mas soam muito diferentes. Informe sempre as taxas junto com a diferença relativa."
      },
      {
        id: "planejar",
        tipo: "ordenar",
        titulo: "Planeje o teste A/B",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Escrever a hipótese",
          "Escolher uma única variável",
          "Definir a métrica principal e a de proteção",
          "Calcular amostra e duração",
          "Dividir os usuários ao acaso",
          "Rodar até o fim combinado",
          "Analisar e decidir"
        ],
        explicacao: "A métrica de proteção avisa se a mudança piorou outra coisa importante."
      },
      {
        id: "erros",
        tipo: "escolher",
        titulo: "Evite os erros comuns",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "No segundo dia, B está ganhando. Você encerra o teste?",
            opcoes: ["Sim, já dá para decidir", "Sim, porque a tendência não costuma mudar", "Não, espera a duração combinada"],
            certa: "Não, espera a duração combinada",
            porque: "Parar cedo aumenta a chance de confundir acaso com efeito."
          },
          {
            texto: "O valor-p é baixo, mas a melhora é de 0,1 ponto e custa meses de trabalho. O que pesar?",
            opcoes: ["O valor-p, que já decide", "A relevância prática", "A cor do botão"],
            certa: "A relevância prática",
            porque: "Um efeito pode ser real e, mesmo assim, não valer o custo."
          },
          {
            texto: "Quando não usar um teste A/B?",
            opcoes: [
              "Quando há duas versões",
              "Quando as duas versões têm só uma diferença entre elas",
              "Quando há poucos usuários ou a mudança pode causar dano"
            ],
            certa: "Quando há poucos usuários ou a mudança pode causar dano",
            porque: "Nesses casos, prefira observar e entrevistar usuários."
          }
        ]
      }
    ]
  },
  19: {
    atividades: [
      {
        id: "fontes",
        tipo: "classificar",
        titulo: "Primária ou secundária?",
        enunciado: "Classifique cada fonte para estudar um caso.",
        grupos: [
          {
            nome: "Primária",
            dica: "De quem viveu ou produziu o dado",
            itens: ["Entrevista com a diretora do produto", "Relatório financeiro da empresa"]
          },
          {
            nome: "Secundária",
            dica: "Comenta ou resume",
            itens: ["Reportagem sobre o aplicativo", "Vídeo de análise de um canal"]
          }
        ],
        explicacao: "A primária está mais perto do fato, mas também pode ter interesse. Compare mais de uma."
      },
      {
        id: "vies",
        tipo: "classificar",
        titulo: "Encontre o erro de raciocínio",
        enunciado: "Ligue cada frase ao erro.",
        grupos: [
          { nome: "Viés de sobrevivência", itens: ["Todos os aplicativos famosos têm medalhas, então medalhas dão sucesso"] },
          { nome: "Confundir correlação com causa", itens: ["Os downloads subiram no verão, então foi o novo ícone"] },
          { nome: "Ignorar o contexto", itens: ["Funcionou lá em 2010, então funciona aqui hoje"] }
        ],
        explicacao: "Quantos aplicativos com medalhas fracassaram e ninguém lembra?"
      },
      {
        id: "licoes",
        tipo: "escolher",
        titulo: "Tire boas lições",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Um jogo de caminhada explodiu e, meses depois, perdeu muitos usuários. Qual pergunta ajuda mais?",
            opcoes: ["O que mantinha o interesse no começo e o que mudou?", "De quem é a culpa?", "Quantos downloads o jogo teve no mês de lançamento?"],
            certa: "O que mantinha o interesse no começo e o que mudou?",
            porque: "Contexto, novidade e conteúdo mudam com o tempo."
          },
          {
            texto: "Qual lição serve melhor ao projeto?",
            opcoes: [
              "Usar as mesmas mecânicas do caso, porque elas já funcionaram com milhões de pessoas",
              "Mostrar progresso já no primeiro minuto, porque o caso perdeu usuários no início",
              "Fazer sucesso"
            ],
            certa: "Mostrar progresso já no primeiro minuto, porque o caso perdeu usuários no início",
            porque: "Uma boa lição diz o que fazer e em que evidência se apoia."
          }
        ]
      }
    ]
  },
  22: {
    video: {
      youtube: "pDVfNf5GvPg",
      titulo: "Os 12 princípios da animação",
      duracao: "2 min 20 s",
      credito: "Brown Bag Films, textos em inglês",
      observe: "em que momento você vê a antecipação e o esticar e achatar?"
    },
    atividades: [
      {
        id: "principios",
        tipo: "classificar",
        titulo: "Reconheça o princípio",
        enunciado: "Ligue cada descrição ao princípio de animação.",
        grupos: [
          { nome: "Antecipação", itens: ["Agachar antes de pular"] },
          { nome: "Esticar e achatar", itens: ["A bola se deforma ao bater no chão"] },
          { nome: "Sobreposição", itens: ["A capa continua a se mover quando o herói para"] },
          { nome: "Arcos", itens: ["O braço faz uma curva ao acenar"] },
          { nome: "Exagero", itens: ["Os olhos saltam no susto"] }
        ],
        explicacao: "Os princípios dão peso e intenção. Em jogos, eles não podem atrasar a resposta ao comando."
      },
      {
        id: "easing",
        tipo: "completar",
        titulo: "Complete as curvas",
        enunciado: "Sobra uma peça.",
        frases: [
          "O movimento com velocidade constante usa curva [linear] e parece mecânico.",
          "Na curva [ease-out], o objeto começa rápido e desacelera no fim.",
          "Na curva [ease-in], ele começa devagar e acelera.",
          "O computador calcula os quadros entre dois [quadros-chave]."
        ],
        extras: ["ping-pong"],
        explicacao: "Um menu que entra na tela costuma ficar melhor com ease-out, porque responde logo e para com suavidade."
      },
      {
        id: "tempo",
        tipo: "escolher",
        titulo: "Ajuste o tempo",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "A bola parece um balão. O que mudar para dar peso?",
            opcoes: ["Manter a velocidade constante e repetir a mesma altura", "Acelerar a queda e diminuir a altura a cada quique", "Aumentar o tamanho"],
            certa: "Acelerar a queda e diminuir a altura a cada quique",
            porque: "O espaçamento entre os quadros é o que mostra o peso."
          },
          {
            texto: "O jogador aperta o botão de pulo. Qual antecipação funciona melhor?",
            opcoes: ["Um segundo inteiro, para o movimento ficar bem claro", "Depende só do estilo", "Muito curta, para o comando responder na hora"],
            certa: "Muito curta, para o comando responder na hora",
            porque: "Se a animação demora, o controle parece travado."
          },
          {
            texto: "Uma pessoa sente enjoo com movimentos na tela. O que oferecer?",
            opcoes: ["Efeitos mais rápidos e curtos", "Tela maior", "A opção de reduzir movimento"],
            certa: "A opção de reduzir movimento",
            porque: "Troque deslocamentos grandes por mudanças suaves de opacidade."
          }
        ]
      }
    ]
  },
  24: {
    atividades: [
      {
        id: "diegese",
        tipo: "classificar",
        titulo: "Dentro ou fora do mundo do jogo?",
        enunciado: "Classifique cada elemento de interface.",
        grupos: [
          {
            nome: "Diegética",
            dica: "Os personagens também veem",
            itens: ["Munição mostrada na própria arma", "Mapa de papel na mão do herói"]
          },
          { nome: "Não diegética", dica: "Só o jogador vê", itens: ["Barra de vida no canto da tela", "Contador de pontos"] }
        ],
        explicacao: "A interface diegética aumenta a imersão, mas precisa continuar legível."
      },
      {
        id: "estados",
        tipo: "classificar",
        titulo: "Escolha o estado do botão",
        enunciado: "Ligue cada situação ao estado.",
        grupos: [
          { nome: "Normal", itens: ["Está disponível, sem interação"] },
          { nome: "Foco", itens: ["O controle parou sobre ele"] },
          { nome: "Pressionado", itens: ["O jogador está apertando agora"] },
          { nome: "Bloqueado", itens: ["Falta uma chave para usar"] }
        ],
        explicacao: "O foco precisa ser bem visível para quem joga com controle ou teclado."
      },
      {
        id: "prioridade",
        tipo: "ordenar",
        titulo: "Priorize o HUD em combate",
        enunciado: "Coloque da informação mais importante para a menos importante.",
        itens: ["Vida quase no fim", "Munição", "Objetivo da missão", "Nome da música"],
        explicacao: "O que exige reação imediata ganha mais contraste, tamanho e movimento."
      },
      {
        id: "legivel",
        tipo: "escolher",
        titulo: "Teste a leitura",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Aliados são verdes e inimigos são vermelhos. O que falta?",
            opcoes: ["Um verde mais bonito", "Outra diferença, como forma ou ícone", "Tons mais fortes das mesmas duas cores"],
            certa: "Outra diferença, como forma ou ícone",
            porque: "Muitas pessoas com daltonismo confundem essas duas cores."
          },
          {
            texto: "A transição do menu dura dois segundos. O que o jogador sente?",
            opcoes: ["Mais imersão a cada vez", "Curiosidade, porque a animação é bonita", "Demora, principalmente na décima vez"],
            certa: "Demora, principalmente na décima vez",
            porque: "Transições usadas o tempo todo precisam ser curtas ou puláveis."
          }
        ]
      }
    ]
  },
  25: {
    atividades: [
      {
        id: "etapas",
        tipo: "ordenar",
        titulo: "Monte a explosão",
        enunciado: "Coloque as etapas do efeito na ordem.",
        itens: [
          "Antecipação: um brilho se concentra",
          "Impacto: clarão e fragmentos",
          "Dissipação: fumaça que some aos poucos"
        ],
        explicacao: "O impacto é rápido. A dissipação dura mais e mostra que o perigo passou."
      },
      {
        id: "parametros",
        tipo: "classificar",
        titulo: "Ajuste o parâmetro",
        enunciado: "Ligue cada desejo ao parâmetro do sistema de partículas.",
        grupos: [
          { nome: "Emissão", itens: ["Mais faíscas por segundo"] },
          { nome: "Vida", itens: ["Faíscas que somem mais cedo"] },
          { nome: "Velocidade", itens: ["Faíscas que vão mais longe em menos tempo"] },
          { nome: "Colisão", itens: ["Faíscas que quicam no chão"] }
        ],
        explicacao: "Exponha só os parâmetros que o artista vai ajustar, como cor, tamanho e duração."
      },
      {
        id: "ferramentas",
        tipo: "classificar",
        titulo: "De qual engine é?",
        enunciado: "Leve cada item para a engine certa.",
        grupos: [
          { nome: "Unity", itens: ["VFX Graph"] },
          { nome: "Unreal", itens: ["Niagara"] }
        ],
        explicacao: "As ideias são as mesmas: emissão, vida, velocidade, cor e tamanho."
      },
      {
        id: "desempenho",
        tipo: "escolher",
        titulo: "Otimize o efeito",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "A fumaça tem muitas camadas transparentes na tela inteira. Qual é o problema?",
            opcoes: ["Overdraw: o mesmo ponto é desenhado várias vezes", "Falta de colisão: as partículas atravessam o cenário", "Excesso de memória no disco"],
            certa: "Overdraw: o mesmo ponto é desenhado várias vezes",
            porque: "Use menos partículas, texturas melhores e áreas menores."
          },
          {
            texto: "O efeito é lindo, mas esconde o ataque do chefe. O que fazer?",
            opcoes: ["Avisar no tutorial que o ataque existe", "Reduzir ou deslocar o efeito", "Tirar o ataque"],
            certa: "Reduzir ou deslocar o efeito",
            porque: "A informação do jogo vem antes do espetáculo."
          },
          {
            texto: "Por que evitar flashes fortes e repetidos?",
            opcoes: ["Deixam o efeito mais pesado para a placa de vídeo do jogador", "São difíceis de programar", "Podem provocar crises em pessoas com fotossensibilidade"],
            certa: "Podem provocar crises em pessoas com fotossensibilidade",
            porque: "Ofereça a opção de reduzir flashes e avise antes."
          }
        ]
      }
    ]
  },
  26: {
    video: {
      youtube: "eMGF30mMzK4",
      titulo: "O que é ping, ou latência",
      duracao: "1 min 52 s",
      credito: "Certto",
      observe: "por que a latência pesa mais no jogo na nuvem do que em um filme?"
    },
    atividades: [
      {
        id: "caminho",
        tipo: "ordenar",
        titulo: "Siga o comando na nuvem",
        enunciado: "Coloque o caminho na ordem.",
        itens: [
          "O jogador aperta o botão",
          "O comando viaja até o servidor",
          "O servidor calcula o quadro",
          "O quadro é codificado em vídeo",
          "O vídeo volta pela internet",
          "O aparelho decodifica e mostra"
        ],
        explicacao: "Cada etapa soma alguns milissegundos. Um servidor mais próximo reduz as duas viagens."
      },
      {
        id: "rede",
        tipo: "classificar",
        titulo: "Qual é o problema de rede?",
        enunciado: "Ligue cada sintoma à causa.",
        grupos: [
          { nome: "Latência alta", itens: ["O personagem sempre responde atrasado"] },
          { nome: "Oscilação (jitter)", itens: ["Ora responde bem, ora atrasa"] },
          { nome: "Perda de pacotes", itens: ["A imagem falha ou congela por instantes"] },
          { nome: "Taxa de bits baixa", itens: ["A imagem fica borrada, mas responde bem"] }
        ],
        explicacao: "Trocar o Wi-Fi por cabo costuma melhorar a oscilação e a perda."
      },
      {
        id: "generos",
        tipo: "escolher",
        titulo: "Escolha o gênero",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual gênero sofre menos com a latência?",
            opcoes: ["Luta entre dois jogadores", "Estratégia por turnos", "Ritmo"],
            certa: "Estratégia por turnos",
            porque: "Quando não há reação imediata, o atraso quase não aparece."
          },
          {
            texto: "O serviço saiu do ar, e você perdeu o acesso ao jogo. Que tema da aula isso ilustra?",
            opcoes: ["Propriedade do jogo", "Ray tracing", "Qualidade da imagem"],
            certa: "Propriedade do jogo",
            porque: "Na nuvem, o jogador depende do serviço, do contrato e do catálogo."
          }
        ]
      }
    ]
  },
  27: {
    atividades: [
      {
        id: "termos",
        tipo: "classificar",
        titulo: "Diferencie os termos",
        enunciado: "Ligue cada situação ao termo.",
        grupos: [
          { nome: "Port", itens: ["Levar um jogo de computador para um console"] },
          { nome: "Cross-play", itens: ["Jogar no celular contra alguém no computador"] },
          { nome: "Progressão compartilhada", itens: ["Continuar no console a partida salva no computador"] }
        ],
        explicacao: "Um jogo pode ter cross-play sem progressão compartilhada, e o contrário também."
      },
      {
        id: "adaptar",
        tipo: "classificar",
        titulo: "O que muda no portátil?",
        enunciado: "Leve cada problema para a solução.",
        grupos: [
          { nome: "Aumentar textos e botões", itens: ["Letras pequenas na tela de 7 polegadas"] },
          { nome: "Adaptar os controles", itens: ["Mira que depende do mouse"] },
          { nome: "Limitar quadros por segundo", itens: ["Bateria que dura pouco"] },
          { nome: "Salvar ao suspender", itens: ["Jogador que para no meio do ônibus"] }
        ],
        explicacao: "Teste em um aparelho real. O simulador não mostra peso, calor nem reflexo na tela."
      },
      {
        id: "quadros",
        tipo: "calcular",
        titulo: "Converta quadros em tempo",
        enunciado: "Tempo por quadro = 1.000 ÷ quadros por segundo.",
        dados: [["Meta com tela de 40 Hz", "40 quadros por segundo"], ["Meta com tela de 50 Hz", "50 quadros por segundo"]],
        campos: [
          { rotulo: "Tempo por quadro a 40", resposta: 25, depois: "ms" },
          { rotulo: "Tempo por quadro a 50", resposta: 20, depois: "ms" }
        ],
        explicacao: "Tudo precisa caber nesse tempo: lógica, física e imagem."
      },
      {
        id: "versoes",
        tipo: "escolher",
        titulo: "Priorize as versões",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "A equipe tem três pessoas e quer lançar em cinco plataformas. O que recomendar?",
            opcoes: ["Lançar em todas no mesmo dia", "Começar pela plataforma com a maior tela", "Lançar onde está o público e portar depois"],
            certa: "Lançar onde está o público e portar depois",
            porque: "Cada plataforma traz testes, certificação e suporte."
          },
          {
            texto: "A loja reprovou o jogo na certificação. O que isso significa?",
            opcoes: ["A avaliação dos jogadores ficou abaixo do mínimo", "Algum requisito técnico da plataforma não foi cumprido", "O preço está errado"],
            certa: "Algum requisito técnico da plataforma não foi cumprido",
            porque: "Leia os requisitos antes de começar o port."
          }
        ]
      }
    ]
  },
  28: {
    video: {
      youtube: "k48rfJt55-k",
      titulo: "O que é ray tracing e como funciona",
      duracao: "2 min 41 s",
      credito: "NVIDIA GeForce Brasil",
      observe: "o que é explicação técnica e o que é propaganda do fabricante?"
    },
    atividades: [
      {
        id: "tecnicas",
        tipo: "classificar",
        titulo: "Qual é a técnica?",
        enunciado: "Ligue cada descrição à técnica.",
        grupos: [
          { nome: "Rasterização", itens: ["Projeta os triângulos na tela, de forma rápida"] },
          { nome: "Ray tracing", itens: ["Segue raios de luz para calcular reflexos e sombras"] },
          { nome: "Upscaling", itens: ["Calcula em resolução menor e amplia a imagem"] },
          { nome: "Geração de quadros", itens: ["Cria quadros entre os que foram calculados"] }
        ],
        explicacao: "Muitos jogos combinam as quatro."
      },
      {
        id: "marcas",
        tipo: "classificar",
        titulo: "De quem é?",
        enunciado: "Ligue cada tecnologia de upscaling à empresa.",
        grupos: [
          { nome: "NVIDIA", itens: ["DLSS"] },
          { nome: "AMD", itens: ["FSR"] },
          { nome: "Intel", itens: ["XeSS"] }
        ],
        explicacao: "A compatibilidade muda conforme a versão e a placa. Confira antes de recomendar."
      },
      {
        id: "upscaling",
        tipo: "calcular",
        titulo: "Calcule os pixels",
        enunciado: "O jogo calcula em 1920 × 1080 e exibe em 3840 × 2160.",
        dados: [["Resolução interna", "1920 × 1080"], ["Resolução de saída", "3840 × 2160"]],
        campos: [
          { rotulo: "Quantas vezes mais pixels tem a saída", resposta: 4, depois: "vezes" },
          { rotulo: "Parte dos pixels realmente calculada", resposta: 25, depois: "%" }
        ],
        explicacao: "O resto é reconstruído. Por isso surgem artefatos em grades, cabelos e objetos rápidos."
      },
      {
        id: "escolha",
        tipo: "escolher",
        titulo: "Recomende a configuração",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "A geração de quadros mostra 120 na tela, mas o jogo calcula 60. Como fica a resposta ao comando?",
            opcoes: ["Igual à de 120, porque a tela mostra 120", "Próxima da de 60, com algum atraso a mais", "Mais rápida que a de 120"],
            certa: "Próxima da de 60, com algum atraso a mais",
            porque: "A imagem fica mais fluida, mas o comando não é lido mais vezes."
          },
          {
            texto: "Para um computador de entrada, o que ajustar primeiro?",
            opcoes: ["Desligar o ray tracing e usar upscaling", "Aumentar a qualidade das sombras e reflexos", "Aumentar a resolução interna"],
            certa: "Desligar o ray tracing e usar upscaling",
            porque: "Dê a escolha ao jogador, com opções claras no menu."
          }
        ]
      }
    ]
  },
  29: {
    atividades: [
      {
        id: "ue",
        tipo: "classificar",
        titulo: "Ligue o recurso ao que ele faz",
        enunciado: "Leve cada descrição para o recurso da Unreal.",
        grupos: [
          { nome: "Lumen", itens: ["Luz indireta e reflexos que mudam em tempo real"] },
          { nome: "Nanite", itens: ["Modelos com muitos triângulos e detalhe automático"] },
          { nome: "MegaLights", itens: ["Muitas luzes dinâmicas com sombra na cena"] }
        ],
        explicacao: "Os recursos resolvem problemas diferentes. Ligue um por vez para saber o custo de cada um."
      },
      {
        id: "luz",
        tipo: "classificar",
        titulo: "Dinâmica ou pré-calculada?",
        enunciado: "Escolha a luz para cada caso.",
        grupos: [
          { nome: "Dinâmica", itens: ["O jogador derruba a parede e entra sol", "O dia vira noite durante o jogo"] },
          { nome: "Pré-calculada (baked)", itens: ["Museu com luz que nunca muda", "Jogo para um celular simples"] }
        ],
        explicacao: "A luz pré-calculada custa pouco para exibir, mas precisa ser refeita quando a cena muda."
      },
      {
        id: "medir",
        tipo: "ordenar",
        titulo: "Meça com método",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Fixar a cena e a câmera",
          "Medir o ponto de partida",
          "Ativar um único recurso",
          "Medir de novo",
          "Comparar e registrar",
          "Voltar ao começo e testar o próximo"
        ],
        explicacao: "Se dois recursos mudam juntos, não dá para saber qual pesou."
      },
      {
        id: "gargalo",
        tipo: "escolher",
        titulo: "Encontre o gargalo",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O stat unit mostra Game 6 ms, Draw 8 ms e GPU 24 ms. Onde está o gargalo?",
            opcoes: ["Na lógica do jogo", "No disco", "Na GPU"],
            certa: "Na GPU",
            porque: "O maior tempo é o que limita o quadro."
          },
          {
            texto: "A GPU é o gargalo. O que tentar primeiro?",
            opcoes: [
              "Simplificar a IA dos inimigos",
              "Reduzir o número de scripts que rodam por quadro",
              "Reduzir a resolução ou a qualidade das sombras"
            ],
            certa: "Reduzir a resolução ou a qualidade das sombras",
            porque: "IA e scripts pesam na CPU, e não aqui."
          }
        ]
      }
    ]
  },
  30: {
    atividades: [
      {
        id: "tipos",
        tipo: "classificar",
        titulo: "Procedural ou generativa?",
        enunciado: "Classifique cada exemplo.",
        grupos: [
          {
            nome: "Geração procedural",
            dica: "Segue regras escritas pela equipe",
            itens: ["Mapa criado por semente e ruído de Perlin", "Caverna feita com autômato celular"]
          },
          {
            nome: "IA generativa",
            dica: "Modelo treinado com dados",
            itens: ["Texto de missão escrito a partir de uma instrução", "Trecho de código sugerido por um assistente"]
          }
        ],
        explicacao: "Na procedural, a mesma semente com as mesmas regras repete o resultado."
      },
      {
        id: "gerador",
        tipo: "ordenar",
        titulo: "Construa o gerador de níveis",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Definir tamanho, entrada e saída",
          "Escrever as regras",
          "Fixar uma semente",
          "Gerar o nível",
          "Verificar se há caminho até a saída",
          "Testar com outras sementes"
        ],
        explicacao: "Com a semente fixa, um erro pode ser repetido e corrigido."
      },
      {
        id: "instrucao",
        tipo: "completar",
        titulo: "Escreva uma boa instrução",
        enunciado: "Sobram duas peças.",
        frases: [
          "Diga a engine e a [versão] usadas.",
          "Explique o [contexto]: o que o código faz e onde ele entra.",
          "Antes de usar a resposta, [teste] e confira a licença."
        ],
        extras: ["elogie", "senha"],
        explicacao: "Não envie senhas, chaves nem código que você não tem permissão para compartilhar."
      },
      {
        id: "revisar",
        tipo: "escolher",
        titulo: "Revise o que a IA fez",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O assistente sugeriu uma função que não existe na engine. O que aconteceu?",
            opcoes: [
              "Ele inventou uma resposta que parece certa",
              "A engine está desatualizada, com certeza",
              "O computador está lento"
            ],
            certa: "Ele inventou uma resposta que parece certa",
            porque: "Confira na documentação oficial."
          },
          {
            texto: "O gerador criou 500 níveis, todos parecidos. O que falta?",
            opcoes: ["Regras que criem variedade e intenção", "Mais níveis, até surgirem alguns diferentes", "Um computador melhor"],
            certa: "Regras que criem variedade e intenção",
            porque: "Quantidade não substitui design."
          }
        ]
      }
    ]
  },
  31: {
    atividades: [
      {
        id: "npc",
        tipo: "classificar",
        titulo: "Qual técnica combina?",
        enunciado: "Ligue cada personagem à técnica.",
        grupos: [
          { nome: "Máquina de estados", itens: ["Guarda que alterna entre patrulhar e perseguir"] },
          { nome: "Árvore de comportamento", itens: ["Chefe que avalia várias prioridades em sequência"] },
          { nome: "Modelo de linguagem", itens: ["Morador que responde a perguntas livres"] }
        ],
        explicacao: "O modelo de linguagem dá liberdade, mas exige filtros, memória e controle de custo."
      },
      {
        id: "uso",
        tipo: "classificar",
        titulo: "Pode usar?",
        enunciado: "Classifique cada situação do projeto.",
        grupos: [
          {
            nome: "Pode, com registro",
            itens: [
              "Voz sintética de uma atriz que autorizou por contrato",
              "Ideia inicial gerada por IA e refeita pela equipe"
            ]
          },
          {
            nome: "Não pode",
            itens: ["Voz clonada de um dublador sem autorização", "Imagem no estilo de um artista vendida como se fosse dele"]
          }
        ],
        explicacao: "Consentimento, crédito e identificação protegem as pessoas e o projeto."
      },
      {
        id: "debate",
        tipo: "classificar",
        titulo: "Fato, opinião ou previsão?",
        enunciado: "Classifique cada frase do debate.",
        grupos: [
          { nome: "Fato", dica: "Dá para verificar", itens: ["A loja exige declarar conteúdo gerado por IA"] },
          { nome: "Opinião", itens: ["Jogo com IA não tem alma"] },
          { nome: "Previsão", itens: ["Em cinco anos não haverá mais testadores"] }
        ],
        explicacao: "No debate, peça a fonte dos fatos e trate as previsões como hipóteses."
      },
      {
        id: "politica",
        tipo: "escolher",
        titulo: "Escreva a política da equipe",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual regra funciona melhor?",
            opcoes: [
              "Cada pessoa usa IA como preferir, desde que o resultado fique bom",
              "É proibido falar de IA",
              "Todo conteúdo feito com IA é revisado por uma pessoa e registrado"
            ],
            certa: "Todo conteúdo feito com IA é revisado por uma pessoa e registrado",
            porque: "Ela diz quem faz o quê e deixa rastro."
          },
          {
            texto: "O personagem com IA disse algo ofensivo a um jogador. De quem é a responsabilidade?",
            opcoes: ["Do estúdio que publicou", "Do jogador que fez a pergunta", "Do jogador"],
            certa: "Do estúdio que publicou",
            porque: "Por isso existem limites, filtros e testes antes do lançamento."
          }
        ]
      }
    ]
  },
  32: {
    atividades: [
      {
        id: "plataformas",
        tipo: "classificar",
        titulo: "UEFN ou Roblox?",
        enunciado: "Leve cada item para a plataforma certa.",
        grupos: [
          { nome: "UEFN", dica: "Fortnite", itens: ["Usa a tecnologia da Unreal", "Programação em Verse"] },
          { nome: "Roblox Studio", itens: ["Programação em Luau, derivada de Lua", "Experiências publicadas na própria Roblox"] }
        ],
        explicacao: "As duas trazem público pronto, mas também impõem regras, taxas e moderação."
      },
      {
        id: "economia",
        tipo: "classificar",
        titulo: "Economia do jogo ou investimento?",
        enunciado: "Classifique cada promessa.",
        grupos: [
          { nome: "Economia do jogo", itens: ["Moedas para comprar roupas do personagem", "Troca de itens entre jogadores"] },
          {
            nome: "Promessa de investimento",
            itens: ["Compre agora, que o item vai valorizar", "Jogue e tenha renda garantida"]
          }
        ],
        explicacao: "Promessa de ganho garantido é sinal de alerta. O valor pode cair a zero."
      },
      {
        id: "nft",
        tipo: "escolher",
        titulo: "Avalie com crítica",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Um projeto diz que o NFT permite usar a espada em qualquer jogo. O que verificar?",
            opcoes: ["Se os outros jogos aceitam e programaram a espada", "Se o preço da espada subiu nos últimos meses", "Se o preço subiu"],
            certa: "Se os outros jogos aceitam e programaram a espada",
            porque: "O registro prova a posse do token, mas não obriga outro jogo a reconhecê-lo."
          },
          {
            texto: "Toda a renda do estúdio vem de uma única plataforma. Qual é o risco?",
            opcoes: ["O público pode crescer rápido demais", "Uma mudança de regra pode derrubar a renda", "Aprender uma linguagem nova"],
            certa: "Uma mudança de regra pode derrubar a renda",
            porque: "Mantenha contato com a comunidade também fora dela."
          },
          {
            texto: "O público da experiência inclui crianças. O que vem primeiro?",
            opcoes: ["Itens pagos exclusivos para a idade", "Mais anúncios", "Segurança no bate-papo e nas compras"],
            certa: "Segurança no bate-papo e nas compras",
            porque: "Conheça as ferramentas de moderação da plataforma e o ECA Digital."
          }
        ]
      }
    ]
  },
  33: {
    atividades: [
      {
        id: "criterios",
        tipo: "classificar",
        titulo: "Escolha pelo critério",
        enunciado: "Ligue cada situação ao critério que mais pesa na escolha da engine.",
        grupos: [
          { nome: "Licença e custo", itens: ["O estúdio quer código aberto e sem taxa"] },
          { nome: "Equipe", itens: ["Todos já programam em C#"] },
          { nome: "Plataforma", itens: ["O jogo precisa rodar em celulares simples"] },
          { nome: "Qualidade visual", itens: ["O projeto é uma cena 3D realista"] }
        ],
        explicacao: "Não existe a melhor engine, e sim a que atende ao projeto, à equipe e ao prazo."
      },
      {
        id: "migrar",
        tipo: "ordenar",
        titulo: "Atualize a engine com segurança",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Ler as notas da nova versão",
          "Salvar uma cópia do projeto no Git",
          "Abrir a cópia em um ramo separado",
          "Testar as partes principais",
          "Decidir se a equipe migra"
        ],
        explicacao: "Perto da entrega, só atualize se houver um problema que a versão nova resolve."
      },
      {
        id: "versao",
        tipo: "escolher",
        titulo: "Decida a versão",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O que significa LTS no nome de uma versão?",
            opcoes: ["Suporte por mais tempo, com foco em estabilidade", "Versão só para testes", "Versão mais recente, com todos os recursos novos"],
            certa: "Suporte por mais tempo, com foco em estabilidade",
            porque: "Para um projeto com prazo, a estabilidade costuma valer mais do que a novidade."
          },
          {
            texto: "Como provar que a tecnologia melhorou o jogo?",
            opcoes: ["Mostrar um vídeo bonito da versão nova do jogo", "Dizer que é moderna", "Comparar o antes e o depois com o mesmo teste"],
            certa: "Comparar o antes e o depois com o mesmo teste",
            porque: "É essa evidência que a entrega E2 pede."
          }
        ]
      }
    ]
  }
};
