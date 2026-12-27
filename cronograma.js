// Datas, turmas e link dos slides de 2027/1.
// Para mudar uma data, altere só este arquivo: todas as páginas usam estes valores.
// (R) indica reposição aos sábados, ainda sujeita a confirmação.
const CRONOGRAMA = {
  ano: 2027,
  slides: "https://canva.link/jz4pzedli9j9024", // link público de visualização dos slides
  turmas: ["Manhã"],
  aulas: {
    1: ["18/02"],
    2: ["20/02"],
    3: ["25/02"],
    4: ["27/02 (R)"],
    5: ["27/02"],
    6: ["04/03"],
    7: ["06/03 (R)"],
    8: ["06/03"],
    9: ["11/03"],
    10: ["13/03 (R)"],
    11: ["13/03"],
    12: ["18/03"],
    13: ["20/03"],
    14: ["25/03"],
    15: ["01/04"],
    16: ["03/04 (R)"],
    17: ["03/04"],
    18: ["08/04"],
    19: ["10/04"],
    20: ["15/04"],
    21: ["17/04"],
    22: ["22/04"],
    23: ["24/04"],
    24: ["29/04"],
    25: ["06/05"],
    26: ["08/05 (R)"],
    27: ["08/05"],
    28: ["13/05"],
    29: ["15/05 (R)"],
    30: ["15/05"],
    31: ["20/05"],
    32: ["22/05 (R)"],
    33: ["22/05"],
    34: ["03/06"],
    35: ["05/06 (R)"],
    36: ["05/06"],
    37: ["10/06"],
    38: ["12/06"],
    39: ["17/06"],
    40: ["19/06"]
  }
};

(function () {
  const { ano, slides, turmas, aulas } = CRONOGRAMA;

  document.querySelectorAll("[data-aula]").forEach(function (el) {
    const datas = aulas[el.dataset.aula];
    if (datas) el.textContent = datas[Number(el.dataset.turma) || 0];
  });

  document.querySelectorAll("[data-slides]").forEach(function (el) {
    if (!slides) return;
    el.href = slides;
    el.hidden = false;
  });

  const aviso = document.getElementById("proxima-aula");
  if (!aviso) return;
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const textos = [];
  turmas.forEach(function (turma, i) {
    const proxima = Object.keys(aulas).map(Number).sort(function (a, b) { return a - b; }).find(function (n) {
      const partes = aulas[n][i].slice(0, 5).split("/").map(Number);
      return new Date(ano, partes[1] - 1, partes[0]) >= hoje;
    });
    if (!proxima) return;
    textos.push((turmas.length > 1 ? turma + ": a" : "A") + "ula " + proxima + ", em " + aulas[proxima][i]);
    const linha = document.getElementById("aula-" + proxima);
    if (linha) linha.classList.add("proxima");
  });
  if (textos.length) {
    aviso.textContent = "Próxima aula. " + textos.join(". ") + ".";
    aviso.hidden = false;
  }
})();
