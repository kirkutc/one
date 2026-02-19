function buildAnalysisLines(score) {
  const ratio = score?.ratio ?? 0;
  const lines = [];

  if (ratio >= 0.67) {
    lines.push("Вы отлично разбираетесь в возможностях умных колонок.");
    lines.push(
      "Ваши ответы показывают, что для вас важнее всего качественный звук и голосовое управление."
    );
  } else if (ratio >= 0.34) {
    lines.push(
      "Вы используете музыку в повседневной жизни и готовы к более умным сценариям."
    );
    lines.push(
      "Для вас мы подобрали баланс между простотой управления и насыщенным звуком."
    );
  } else {
    lines.push(
      "Судя по ответам, вы только начинаете знакомство с умными колонками."
    );
    lines.push(
      "Мы собрали базовую конфигурацию, которая не перегрузит вас настройками, но даст ощутимый прирост комфорта."
    );
  }

  lines.push(
    "Специальная промо-цена будет закреплена за вашим номером телефона после отправки формы на следующем шаге."
  );

  return lines;
}

function showAnalysisLines(lines) {
  const container = document.getElementById("analysis-result");
  if (!container) return;

  container.innerHTML = "";

  lines.forEach((text, index) => {
    const line = document.createElement("p");
    line.className = "analysis-line";

    const bullet = document.createElement("span");
    bullet.className = "analysis-line__bullet";

    const textSpan = document.createElement("span");
    textSpan.className = "analysis-line__text";
    textSpan.textContent = text;

    line.appendChild(bullet);
    line.appendChild(textSpan);

    container.appendChild(line);

    setTimeout(() => {
      line.classList.add("analysis-line--visible");
    }, 700 * (index + 1));
  });
}

window.startAnalysisSequence = function startAnalysisSequence(score) {
  const lines = buildAnalysisLines(score);
  showAnalysisLines(lines);

  setTimeout(() => {
    if (typeof activateSection === "function") {
      activateSection("offer");
    }
  }, 700 * (lines.length + 2));
};

