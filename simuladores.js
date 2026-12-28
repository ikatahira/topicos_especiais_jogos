// Simuladores das aulas desta disciplina. Os dados são inventados para estudo, e nada é enviado.
(function () {
  const { el, desafios, opcoes, dados, fixo, regua, tela, animacao, inteiro, montar } = Simulador;

  montar({
    testeab: function (raiz) {
      const DIAS = 14;
      const LIMITE = 0.05;
      const e = { melhor: false, cedo: true, grupo: 1000 };
      let ultimo = null;
      const metas = desafios([
        "Com B igual a A, rode 100 testes parando no primeiro resultado abaixo de 0,05.",
        "Repita esperando os 14 dias e compare os alarmes falsos.",
        "Com B melhor de verdade, ache uma amostra que perceba isso em pelo menos 80 de 100 testes."
      ], "Muito bem. Quem olha todo dia e para na primeira boa notícia encontra vencedores que não existem. E uma amostra pequena deixa passar melhorias reais. Por isso o tamanho e a duração são definidos antes.");
      const t = tela(raiz, 640, 230, "Gráfico: o valor-p do último teste em cada um dos 14 dias.");
      const nums = dados(["Testes rodados", "Apontaram diferença", "Conclusão"]);
      const leitura = el("p", "sim-resumo", "Rode um teste para ver o valor-p mudar a cada dia.");
      leitura.setAttribute("role", "status");

      // Aproximação da função erfc, com erro menor que 0,0000002.
      function erfc(x) {
        const k = 1 / (1 + 0.5 * x);
        return k * Math.exp(-x * x - 1.26551223 + k * (1.00002368 + k * (0.37409196 + k * (0.09678418 + k * (-0.18628806 + k * (0.27886807 + k * (-1.13520398 + k * (1.48851587 + k * (-0.82215223 + k * 0.17087277)))))))));
      }
      function valorP(a, b, n) {
        const p = (a + b) / (2 * n);
        const erro = Math.sqrt(p * (1 - p) * 2 / n);
        return erro ? erfc(Math.abs(a - b) / n / erro / Math.SQRT2) : 1;
      }
      function testar() {
        const serie = [];
        let a = 0;
        let b = 0;
        let n = 0;
        let parada = null;
        for (let d = 1; d <= DIAS; d++) {
          const ate = Math.round(e.grupo * d / DIAS);
          for (; n < ate; n++) {
            if (Math.random() < 0.12) a++;
            if (Math.random() < (e.melhor ? 0.15 : 0.12)) b++;
          }
          serie.push(valorP(a, b, n));
          if (parada == null && e.cedo && serie[d - 1] < LIMITE) parada = d;
        }
        if (parada == null && serie[DIAS - 1] < LIMITE) parada = DIAS;
        return { serie: serie, parada: parada };
      }
      function desenhar() {
        const c = t.c;
        const x = function (d) { return 60 + (d - 1) * 42; };
        const y = function (p) { return 190 - p * 142; };
        c.fillStyle = "#fff";
        c.fillRect(0, 0, 640, 230);
        c.font = t.fonte(15);
        c.fillStyle = c.strokeStyle = t.cor("--suave");
        c.lineWidth = 1;
        c.textAlign = "right";
        [0, 0.5, 1].forEach(function (p) { c.fillText(p.toLocaleString("pt-BR"), 46, y(p) + 5); });
        c.textAlign = "center";
        [1, 4, 7, 10, 14].forEach(function (d) { c.fillText("dia " + d, x(d), 215); });
        c.strokeStyle = c.fillStyle = "#b3261e";
        c.setLineDash([6, 5]);
        c.beginPath();
        c.moveTo(55, y(LIMITE));
        c.lineTo(620, y(LIMITE));
        c.stroke();
        c.setLineDash([]);
        c.textAlign = "right";
        c.fillText("- - limite 0,05", 622, 20);
        c.fillStyle = t.cor("--suave");
        c.textAlign = "left";
        c.fillText("valor-p", 20, 20);
        if (!ultimo) return;
        c.strokeStyle = c.fillStyle = t.cor("--destaque");
        c.lineWidth = 3;
        c.beginPath();
        ultimo.serie.forEach(function (p, i) { c[i ? "lineTo" : "moveTo"](x(i + 1), y(p)); });
        c.stroke();
        if (ultimo.parada) {
          c.beginPath();
          c.arc(x(ultimo.parada), y(ultimo.serie[ultimo.parada - 1]), 8, 0, 7);
          c.fill();
        }
      }
      function limpar() {
        ultimo = null;
        nums.mostrar([0, "–", "–"]);
        leitura.textContent = "Rode os testes com a nova configuração.";
        desenhar();
      }
      function rodar(vezes) {
        let acharam = 0;
        for (let i = 0; i < vezes; i++) {
          ultimo = testar();
          if (ultimo.parada) acharam++;
        }
        desenhar();
        const erros = e.melhor ? vezes - acharam : acharam;
        nums.mostrar([vezes, acharam, erros ? inteiro(erros) + (erros > 1 ? " erradas" : " errada") : "Certa"]);
        leitura.textContent = vezes === 1
          ? ultimo.parada ? "O teste apontou diferença no dia " + ultimo.parada + ". " + (e.melhor ? "Ela existe." : "Ela não existe: foi acaso.") : "O teste não apontou diferença. " + (e.melhor ? "Mas ela existe." : "De fato, não há.")
          : e.melhor ? acharam + " de 100 testes perceberam a melhoria." : acharam + " de 100 testes anunciaram uma diferença que não existe.";
        if (vezes < 100) return;
        if (!e.melhor) metas.cumprir(e.cedo ? 0 : 1);
        else if (!e.cedo && acharam >= 80) metas.cumprir(2);
      }
      const acoes = el("div", "sim-acoes");
      [["Rodar um teste", 1, "botao"], ["Rodar 100 testes", 100, "botao claro"]].forEach(function (a) {
        const b = el("button", a[2], a[0]);
        b.addEventListener("click", function () { rodar(a[1]); });
        acoes.append(b);
      });
      const painel = el("div", "sim-painel");
      painel.append(
        opcoes("A verdade, que o time não sabe", [{ valor: false, texto: "B é igual a A (12%)" }, { valor: true, texto: "B é melhor (15% contra 12%)" }], e.melhor, function (v) { e.melhor = v; limpar(); }),
        opcoes("Quando parar", [{ valor: true, texto: "No primeiro dia abaixo de 0,05" }, { valor: false, texto: "Só no fim dos 14 dias" }], e.cedo, function (v) { e.cedo = v; limpar(); }),
        regua("Usuários em cada grupo", [200, 4000, 100], e.grupo, inteiro, function (v) { e.grupo = v; limpar(); })
      );
      raiz.append(
        el("p", "", "Você testa duas versões de uma tela. Aqui dá para saber a verdade e repetir o teste muitas vezes, o que na vida real não acontece."),
        metas.caixa, painel, acoes, t.e, leitura, nums.dl,
        el("p", "sim-nota", "O terceiro desafio vale com a espera até o fim dos 14 dias. O resultado muda a cada rodada, porque os usuários são sorteados.")
      );
      limpar();
      leitura.textContent = "Rode um teste para ver o valor-p mudar a cada dia.";
    },

    bola: function (raiz) {
      const CHAO = 230;
      const ALTURA = 180;
      const RAIO = 24;
      const e = { curva: "linear", tempo: 1, perda: 10, deforma: 0 };
      let relogio = 0;
      const metas = desafios([
        "Bola de boliche: cai acelerando, quase não volta e não se deforma.",
        "Bola de borracha: cai acelerando, volta alto e se deforma bastante.",
        "Balão: primeiro quique com 2 segundos ou mais, sem deformar."
      ], "Muito bem. O desenho é sempre o mesmo círculo. O peso vem do tempo, do espaçamento entre os quadros e da reação ao chão.");
      const t = tela(raiz, 640, 260, "Animação: uma bola cai e quica. As marcas mostram a posição em intervalos iguais.");
      const leitura = el("p", "sim-resumo");
      leitura.setAttribute("role", "status");

      // Lista de trechos: queda, subida, queda, até a bola quase parar.
      function trechos() {
        const l = [{ h: ALTURA, desce: true, d: e.tempo / 2 }];
        let h = ALTURA;
        for (let i = 0; i < 12; i++) {
          h *= 1 - e.perda / 100;
          if (h < 6) break;
          // Na curva acelerada, quiques menores duram menos, como na gravidade.
          const d = e.tempo / 2 * (e.curva === "linear" ? 1 : Math.sqrt(h / ALTURA));
          l.push({ h: h, desce: false, d: d }, { h: h, desce: true, d: d });
        }
        return l;
      }
      function posicao(tempo, l) {
        let s = tempo;
        for (let i = 0; i < l.length; i++) {
          if (s < l[i].d) {
            const k = l[i].desce ? s / l[i].d : 1 - s / l[i].d;
            const queda = e.curva === "linear" ? k : k * k;
            return l[i].h * (1 - queda);
          }
          s -= l[i].d;
        }
        return 0;
      }
      function desenhar() {
        const c = t.c;
        const l = trechos();
        const total = l.reduce(function (a, b) { return a + b.d; }, 0);
        if (relogio > total + 0.8) relogio = 0;
        const agora = Math.min(relogio, total);
        const x = function (s) { return 50 + 540 * s / Math.max(total, 2.5); };
        c.fillStyle = t.cor("--realce");
        c.fillRect(0, 0, 640, 260);
        c.fillStyle = t.cor("--painel");
        c.fillRect(0, CHAO, 640, 30);
        c.fillStyle = t.cor("--suave");
        for (let s = 0; s <= agora; s += 1 / 15) {
          c.beginPath();
          c.arc(x(s), CHAO - RAIO - posicao(s, l), 3, 0, 7);
          c.fill();
        }
        const h = posicao(agora, l);
        const perto = Math.max(0, 1 - h / 26) * (agora < total ? 1 : 0);
        const achata = e.deforma / 100 * perto;
        c.fillStyle = t.cor("--destaque");
        c.beginPath();
        c.ellipse(x(agora), CHAO - h - RAIO * (1 - achata), RAIO * (1 + achata), RAIO * (1 - achata), 0, 0, 7);
        c.fill();
      }
      function atualizar() {
        relogio = 0;
        desenhar();
        const acelera = e.curva === "acelera";
        const peso = acelera && e.perda >= 60 && e.deforma <= 5 && e.tempo <= 1.2;
        const borracha = acelera && e.perda <= 25 && e.deforma >= 30 && e.tempo <= 1.4;
        const balao = e.tempo >= 2 && e.deforma <= 5;
        leitura.textContent = peso ? "Parece uma bola de boliche." : borracha ? "Parece uma bola de borracha." : balao ? "Parece um balão." : acelera ? "Tem peso, mas ainda não lembra nenhum dos três objetos." : "Parece mecânica: a velocidade não muda durante a queda.";
        if (peso) metas.cumprir(0);
        if (borracha) metas.cumprir(1);
        if (balao) metas.cumprir(2);
      }
      const painel = el("div", "sim-painel");
      painel.append(
        opcoes("Curva da queda", [{ valor: "linear", texto: "Linear" }, { valor: "acelera", texto: "Acelerada" }], e.curva, function (v) { e.curva = v; atualizar(); }),
        regua("Duração do primeiro quique", [0.5, 2.2, 0.1], e.tempo, function (v) { return v.toLocaleString("pt-BR") + "\u00a0s"; }, function (v) { e.tempo = v; atualizar(); }),
        regua("Altura perdida a cada quique", [10, 90, 5], e.perda, function (v) { return v + "%"; }, function (v) { e.perda = v; atualizar(); }),
        regua("Esticar e achatar", [0, 50, 5], e.deforma, function (v) { return v + "%"; }, function (v) { e.deforma = v; atualizar(); })
      );
      const acoes = el("div", "sim-acoes");
      acoes.append(animacao(t.e, function (dt) {
        relogio += dt;
        desenhar();
      }));
      raiz.append(
        el("p", "", "Mude o tempo e a reação da bola até ela parecer feita de outro material. As marcas ficam mais afastadas onde a bola anda mais rápido."),
        metas.caixa, t.e, leitura, acoes, painel
      );
      atualizar();
    },

    particulas: function (raiz) {
      const L = 640;
      const A = 280;
      const CHAO = 262;
      const e = { emissao: 60, vida: 1, velocidade: 150, tamanho: 12, gravidade: true, colisao: false };
      let lista = [];
      let resto = 0;
      const metas = desafios([
        "Faça faíscas: pequenas, rápidas, de vida curta, que caem e quicam no chão.",
        "Faça fumaça: grande, lenta, de vida longa e sem gravidade.",
        "Mantenha a fumaça e baixe o custo estimado para até 2 ms."
      ], "Muito bem. Os mesmos parâmetros fazem efeitos bem diferentes. E o custo vem da quantidade e da área coberta: poucas partículas bem escolhidas costumam bastar.");
      const t = tela(raiz, L, A, "Animação: um emissor solta partículas de acordo com os parâmetros escolhidos.");
      const nums = dados(["Partículas ativas", "Área coberta", "Custo estimado"]);

      function passo(dt) {
        resto += e.emissao * dt;
        while (resto >= 1) {
          resto--;
          const ang = -Math.PI / 2 + (Math.random() - 0.5) * (e.gravidade ? 2.2 : 0.7);
          const v = e.velocidade * (0.6 + Math.random() * 0.4);
          lista.push({ x: L / 2, y: CHAO - 30, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, t: 0 });
        }
        lista = lista.filter(function (p) {
          p.t += dt;
          if (e.gravidade) p.vy += 420 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (e.colisao && p.y > CHAO - e.tamanho / 2 && p.vy > 0) {
            p.y = CHAO - e.tamanho / 2;
            p.vy *= -0.5;
            p.vx *= 0.8;
          }
          return p.t < e.vida;
        });
        desenhar();
      }
      function desenhar() {
        const c = t.c;
        c.fillStyle = "#1d1a26";
        c.fillRect(0, 0, L, A);
        lista.forEach(function (p) {
          const k = p.t / e.vida;
          c.globalAlpha = (1 - k) * (e.tamanho > 24 ? 0.35 : 0.9);
          c.fillStyle = e.tamanho > 24 ? "#c9c4d4" : "#f2b84b";
          c.beginPath();
          c.arc(p.x, p.y, e.tamanho / 2 * (e.tamanho > 24 ? 0.6 + k * 0.6 : 1), 0, 7);
          c.fill();
        });
        c.globalAlpha = 1;
        c.fillStyle = "#4a4458";
        c.fillRect(0, CHAO, L, A - CHAO);
      }
      function atualizar() {
        const ativas = e.emissao * e.vida;
        const area = ativas * Math.PI * Math.pow(e.tamanho / 2, 2) / (L * A);
        const custo = ativas * 0.01 + area * 2;
        nums.mostrar([inteiro(ativas), Math.round(area * 100) + "% da tela", custo.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " ms"]);
        if (e.tamanho <= 8 && e.velocidade >= 250 && e.vida <= 1 && e.gravidade && e.colisao) metas.cumprir(0);
        if (e.tamanho >= 40 && e.velocidade <= 100 && e.vida >= 2 && !e.gravidade) {
          metas.cumprir(1);
          if (custo <= 2) metas.cumprir(2);
        }
      }
      function controle(titulo, faixa, campo, unidade) {
        return regua(titulo, faixa, e[campo], function (v) { return v.toLocaleString("pt-BR") + unidade; }, function (v) { e[campo] = v; atualizar(); });
      }
      const painel = el("div", "sim-painel");
      painel.append(
        controle("Emissão", [5, 200, 5], "emissao", " por segundo"),
        controle("Vida", [0.2, 3, 0.1], "vida", " s"),
        controle("Velocidade", [20, 400, 10], "velocidade", " px/s"),
        controle("Tamanho", [2, 60, 2], "tamanho", " px"),
        opcoes("Física", [{ valor: "gravidade", texto: "Gravidade" }, { valor: "colisao", texto: "Colisão com o chão" }], ["gravidade"], function (v, sim) { e[v] = sim; atualizar(); }, true)
      );
      const acoes = el("div", "sim-acoes");
      acoes.append(animacao(t.e, passo));
      raiz.append(
        el("p", "", "Ajuste os parâmetros do emissor, como no Niagara ou no VFX Graph, e transforme o mesmo sistema em faíscas ou em fumaça."),
        metas.caixa, t.e, nums.dl, acoes, painel,
        el("p", "sim-nota", "O custo é uma estimativa inventada para comparar escolhas. Meça sempre o tempo de quadro na sua engine e no aparelho mais fraco.")
      );
      // Avança um pouco para quem começa com a animação parada ver o efeito.
      for (let i = 0; i < 30; i++) passo(1 / 30);
      atualizar();
    },

    latencia: function (raiz) {
      const L = 640;
      const A = 200;
      const CHAO = 160;
      const TOTAL = 10;
      const VELOCIDADE = 330;
      const PULO = 0.52;
      const corredor = { x: 90, l: 26, a: 34 };
      const obstaculo = { l: 22, a: 34 };
      let atraso = 0;
      let oscila = false;
      let jogo = null;
      const metas = desafios([
        "Jogue uma partida sem atraso.",
        "Jogue com 250 ms e compare o resultado.",
        "Ligue a oscilação e tente se adaptar."
      ], "Muito bem. Com atraso fixo, dá para treinar e apertar antes. Com oscilação, cada comando chega em um tempo diferente, e o treino ajuda menos. Pense em quais gêneros aguentam isso na nuvem.");
      const tela = el("canvas", "sim-tela");
      tela.width = L * 2;
      tela.height = A * 2;
      tela.setAttribute("role", "img");
      tela.setAttribute("aria-label", "Jogo: um corredor precisa pular os obstáculos que vêm da direita.");
      const c = tela.getContext("2d");
      c.scale(2, 2);
      const estilo = getComputedStyle(raiz);
      const cor = function (n) { return estilo.getPropertyValue(n).trim(); };
      const pular = el("button", "botao sim-pular", "Começar");
      const placar = el("p", "sim-resumo", "Pule os " + TOTAL + " obstáculos. Use o botão, a tela do jogo ou a barra de espaço.");
      placar.setAttribute("role", "status");
      const tabela = el("table", "sim-tabela");
      const corpo = el("tbody");
      const cab = el("tr");
      ["Partida", "Atraso", "Oscilação", "Pulou"].forEach(function (t) {
        const th = el("th", "", t);
        th.scope = "col";
        cab.append(th);
      });
      const thead = el("thead");
      thead.append(cab);
      tabela.append(thead, corpo);
      tabela.hidden = true;

      function altura(t) {
        if (!jogo || jogo.salto == null) return 0;
        const k = (t - jogo.salto) / PULO;
        return k >= 0 && k < 1 ? 320 * k * (1 - k) : 0;
      }
      function desenhar(t) {
        c.fillStyle = cor("--realce");
        c.fillRect(0, 0, L, A);
        c.fillStyle = cor("--painel");
        c.fillRect(0, CHAO, L, A - CHAO);
        if (jogo) {
          jogo.obstaculos.forEach(function (o) {
            const x = corredor.x + (o.t - t) * VELOCIDADE;
            if (x < -30 || x > L) return;
            c.fillStyle = o.bateu ? "#b3261e" : cor("--texto");
            c.fillRect(x, CHAO - obstaculo.a, obstaculo.l, obstaculo.a);
          });
        }
        c.fillStyle = cor("--destaque");
        c.beginPath();
        c.roundRect(corredor.x, CHAO - corredor.a - altura(t), corredor.l, corredor.a, 6);
        c.fill();
        // O aviso mostra quando o comando saiu, para o aluno ver o atraso.
        if (jogo && jogo.aperto != null && t - jogo.aperto < 0.18) {
          c.font = "700 16px sans-serif";
          c.fillText("Você apertou", corredor.x - 30, 34);
        }
      }
      function acabar() {
        const pulou = jogo.obstaculos.filter(function (o) { return !o.bateu; }).length;
        const tr = el("tr");
        [corpo.children.length + 1, atraso + " ms", oscila ? "Sim" : "Não", pulou + " de " + TOTAL].forEach(function (v) { tr.append(el("td", "", v)); });
        corpo.append(tr);
        tabela.hidden = false;
        placar.textContent = "Fim da partida: você pulou " + pulou + " de " + TOTAL + ".";
        if (oscila) metas.cumprir(2);
        else if (atraso === 0) metas.cumprir(0);
        else if (atraso === 250) metas.cumprir(1);
        jogo = null;
        controles.disabled = false;
        // A pausa evita que um último toque comece outra partida.
        pular.disabled = true;
        setTimeout(function () {
          pular.disabled = false;
          pular.textContent = "Jogar de novo";
        }, 900);
        desenhar(0);
      }
      function quadro(agora) {
        if (!jogo) return;
        // Se a página parar (troca de aba, por exemplo), o jogo espera em vez de saltar.
        if (jogo.antes != null) jogo.t += Math.min(agora - jogo.antes, 50) / 1000;
        jogo.antes = agora;
        const t = jogo.t;
        // Um comando só tem efeito depois do atraso.
        while (jogo.comandos.length && jogo.comandos[0] <= t) {
          const quando = jogo.comandos.shift();
          if (jogo.salto == null || quando - jogo.salto >= PULO) jogo.salto = quando;
        }
        let passaram = 0;
        jogo.obstaculos.forEach(function (o) {
          const x = corredor.x + (o.t - t) * VELOCIDADE;
          if (x < corredor.x + corredor.l && x + obstaculo.l > corredor.x && altura(t) < obstaculo.a) o.bateu = true;
          if (x + obstaculo.l < corredor.x) passaram++;
        });
        desenhar(t);
        if (passaram === TOTAL) return acabar();
        requestAnimationFrame(quadro);
      }
      function comando() {
        if (pular.disabled) return;
        if (!jogo) {
          const obstaculos = [];
          let t = 2;
          for (let i = 0; i < TOTAL; i++) {
            obstaculos.push({ t: t, bateu: false });
            t += 1.1 + Math.random() * 0.7;
          }
          jogo = { obstaculos: obstaculos, comandos: [], salto: null, aperto: null, antes: null, t: 0 };
          controles.disabled = true;
          pular.textContent = "Pular";
          pular.focus({ preventScroll: true });
          placar.textContent = "Partida em andamento.";
          requestAnimationFrame(quadro);
          return;
        }
        jogo.aperto = jogo.t;
        jogo.comandos.push(jogo.t + atraso / 1000 + (oscila ? Math.random() * 0.25 : 0));
        jogo.comandos.sort(function (a, b) { return a - b; });
      }
      // O jogo responde ao apertar, e não ao soltar. O clique cobre leitores de tela.
      let apertou = false;
      [pular, tela].forEach(function (alvo) {
        alvo.addEventListener("pointerdown", function (ev) {
          if (ev.button || (alvo === tela && !jogo)) return;
          if (alvo === pular) apertou = true;
          comando();
        });
      });
      pular.addEventListener("keydown", function (ev) {
        if (ev.key !== " " && ev.key !== "Enter") return;
        ev.preventDefault();
        if (!ev.repeat) comando();
      });
      pular.addEventListener("keyup", function (ev) { if (ev.key === " ") ev.preventDefault(); });
      pular.addEventListener("click", function () {
        if (!apertou) comando();
        apertou = false;
      });

      const controles = el("fieldset", "sim-painel sim-livre");
      controles.append(
        opcoes("Atraso do comando", [0, 60, 120, 250].map(function (v) { return { valor: v, texto: v ? v + " ms" : "Sem atraso" }; }), 0, function (v) { atraso = v; }),
        opcoes("Oscilação (jitter)", [{ valor: "sim", texto: "Somar de 0 a 250 ms, ao acaso" }], [], function (v, sim) { oscila = sim; }, true)
      );
      raiz.append(
        el("p", "", "No jogo em nuvem, o comando viaja até o servidor e a imagem volta. Escolha o atraso, jogue e compare as partidas."),
        metas.caixa, controles, tela, pular, placar, tabela,
        el("p", "sim-nota", "O atraso simulado se soma ao da sua tela e do seu teclado. Por isso, nem “sem atraso” é zero.")
      );
      desenhar(0);
    },

    niveis: function (raiz) {
      const COL = 32;
      const LIN = 14;
      const LADO = 20;
      const e = { semente: 2027, paredes: 40, suavizar: 3, caminho: false };
      const usadas = [];
      let seguidos = 0;
      const metas = desafios([
        "Troque a semente e depois volte à anterior: o nível precisa ser idêntico.",
        "Encontre um nível em que não dá para chegar à saída.",
        "Ligue a regra do caminho e gere 5 níveis seguidos sorteando a semente."
      ], "Muito bem. A semente torna o acaso repetível, o que ajuda a testar e a corrigir erros. E a regra do caminho garante que todo nível possa ser vencido.");
      const t = tela(raiz, COL * LADO, LIN * LADO, "Mapa do nível: paredes escuras, chão claro, entrada à esquerda e saída à direita.");
      const leitura = el("p", "sim-resumo");
      leitura.setAttribute("role", "status");

      // Gerador de números com semente (mulberry32): a mesma semente dá sempre a mesma sequência.
      function sorteador(semente) {
        let s = semente >>> 0;
        return function () {
          s = s + 0x6D2B79F5 >>> 0;
          let r = Math.imul(s ^ s >>> 15, 1 | s);
          r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r;
          return ((r ^ r >>> 14) >>> 0) / 4294967296;
        };
      }
      const borda = function (x, y) { return x < 0 || y < 0 || x >= COL || y >= LIN; };
      const meio = Math.floor(LIN / 2);
      function gerar() {
        const acaso = sorteador(e.semente);
        let m = Array.from({ length: LIN }, function () {
          return Array.from({ length: COL }, function () { return acaso() * 100 < e.paredes; });
        });
        // Autômato celular: a casa vira parede quando a maioria das vizinhas é parede.
        for (let i = 0; i < e.suavizar; i++) {
          m = m.map(function (linha, y) {
            return linha.map(function (_, x) {
              let n = 0;
              for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (borda(x + dx, y + dy) || m[y + dy][x + dx]) n++;
              return n >= 5;
            });
          });
        }
        [0, 1].forEach(function (x) {
          m[meio][x] = m[meio][COL - 1 - x] = false;
        });
        if (e.caminho && !rota(m)) {
          // Abre um túnel que anda para a direita e sobe ou desce ao acaso.
          let x = 0;
          let y = meio;
          while (x < COL - 1 || y !== meio) {
            m[y][x] = false;
            if (x === COL - 1) y += y < meio ? 1 : -1;
            else if (acaso() < 0.6) x++;
            else y = Math.max(1, Math.min(LIN - 2, y + (acaso() < 0.5 ? -1 : 1)));
          }
        }
        return m;
      }
      // Busca em largura da entrada até a saída.
      function rota(m) {
        const veio = { [meio * COL]: -1 };
        const fila = [meio * COL];
        const fim = meio * COL + COL - 1;
        while (fila.length) {
          const p = fila.shift();
          if (p === fim) {
            const passos = [];
            for (let q = p; q !== -1; q = veio[q]) passos.push(q);
            return passos;
          }
          const x = p % COL;
          const y = Math.floor(p / COL);
          [[1, 0], [0, 1], [0, -1], [-1, 0]].forEach(function (d) {
            const q = (y + d[1]) * COL + x + d[0];
            if (borda(x + d[0], y + d[1]) || m[y + d[1]][x + d[0]] || q in veio) return;
            veio[q] = p;
            fila.push(q);
          });
        }
        return null;
      }
      function atualizar() {
        const m = gerar();
        const r = rota(m);
        const c = t.c;
        m.forEach(function (linha, y) {
          linha.forEach(function (parede, x) {
            c.fillStyle = t.cor(parede ? "--painel" : "--realce");
            c.fillRect(x * LADO, y * LADO, LADO, LADO);
          });
        });
        c.fillStyle = t.cor("--destaque");
        (r || []).forEach(function (p) {
          c.beginPath();
          c.arc((p % COL + 0.5) * LADO, (Math.floor(p / COL) + 0.5) * LADO, 3.5, 0, 7);
          c.fill();
        });
        [[0, "E"], [COL - 1, "S"]].forEach(function (a) {
          c.fillStyle = "#17693a";
          c.fillRect(a[0] * LADO, meio * LADO, LADO, LADO);
          c.fillStyle = "#fff";
          c.font = "700 15px sans-serif";
          c.textAlign = "center";
          c.fillText(a[1], (a[0] + 0.5) * LADO, meio * LADO + 15.5);
        });
        leitura.textContent = r ? "Dá para vencer: o caminho mais curto tem " + (r.length - 1) + " passos." : "Não dá para vencer: a saída (S) está isolada da entrada (E).";
        if (!r) metas.cumprir(1);
        return !!r;
      }
      function semear(v) {
        if (v === e.semente) return atualizar();
        if (usadas.includes(v)) metas.cumprir(0);
        usadas.push(e.semente);
        e.semente = v;
        campo.value = v;
        return atualizar();
      }
      const campo = el("input", "sim-numero");
      campo.type = "number";
      campo.min = 0;
      campo.max = 999999;
      campo.value = e.semente;
      campo.addEventListener("change", function () {
        const v = Math.round(Number(campo.value));
        if (campo.value !== "" && v >= 0 && v <= 999999) semear(v);
        else campo.value = e.semente;
      });
      const rotulo = el("label", "sim-semente");
      rotulo.append(el("strong", "", "Semente "), campo);
      const sortear = el("button", "botao", "Sortear");
      sortear.addEventListener("click", function () {
        const venceu = semear(Math.floor(Math.random() * 10000));
        seguidos = e.caminho && venceu ? seguidos + 1 : 0;
        if (seguidos >= 5) metas.cumprir(2);
      });
      const anterior = el("button", "botao claro", "Voltar à anterior");
      anterior.addEventListener("click", function () {
        if (usadas.length) semear(usadas[usadas.length - 1]);
      });
      const acoes = el("div", "sim-acoes");
      acoes.append(rotulo, sortear, anterior);
      const painel = el("div", "sim-painel");
      painel.append(
        regua("Paredes no sorteio", [30, 60, 1], e.paredes, function (v) { return v + "%"; }, function (v) { e.paredes = v; atualizar(); }),
        regua("Rodadas de suavização", [0, 5, 1], e.suavizar, inteiro, function (v) { e.suavizar = v; atualizar(); }),
        opcoes("Regra do nível", [{ valor: "caminho", texto: "Garantir um caminho até a saída" }], [], function (v, sim) { e.caminho = sim; seguidos = 0; atualizar(); }, true)
      );
      raiz.append(
        el("p", "", "Este gerador cria cavernas a partir de uma semente e de regras simples. Mude os valores e veja se o nível continua jogável."),
        metas.caixa, acoes, t.e, leitura, painel
      );
      atualizar();
    }
  });
})();
