const state = {
  mode: "focus",
  level: 1,
  round: 1,
  score: 0,
  seconds: 15,
  timerId: null,
  sound: true
};

const modeNames = {
  focus: "Focus Lab",
  memory: "Memory Vault",
  logic: "Logic Arena",
  speed: "Speed Circuit"
};

const $ = (selector) => document.querySelector(selector);
const screens = document.querySelectorAll(".screen");

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle("active", screen.id === id));
}

function random(max) { return Math.floor(Math.random() * max); }

function makePuzzle() {
  const offset = state.level * 2;
  if (state.mode === "focus") {
    const target = random(9) + offset;
    const decoy = (target + 1 + random(3)) % 12;
    const items = [target, decoy, decoy, decoy];
    for (let i = items.length - 1; i > 0; i--) {
      const j = random(i + 1);
      [items[i], items[j]] = [items[j], items[i]];
    }
    const oddPosition = items.indexOf(target);
    return {
      prompt: "Which symbol is different?",
      display: items.map((n, i) => i === oddPosition ? "◆" : "●").join("  "),
      answers: ["1", "2", "3", "4"].map((n, i) => ({ text: n, correct: i === oddPosition }))
    };
  }

  if (state.mode === "memory") {
    const length = 3 + state.level;
    const sequence = Array.from({ length }, () => random(9) + 1);
    return {
      prompt: `Remember: ${sequence.join(" · ")}<br><small>Which number comes next?</small>`,
      answers: [
        { text: String(sequence.at(-1) + sequence[0]), correct: false },
        { text: String((sequence.at(-1) + 1) % 10), correct: true },
        { text: String(sequence[0]), correct: false },
        { text: String(sequence.at(-1) - 1), correct: false }
      ]
    };
  }

  if (state.mode === "logic") {
    const step = state.level + random(3);
    const start = random(5) + 1;
    const sequence = [start, start + step, start + step * 2, start + step * 3];
    return {
      prompt: `${sequence.slice(0, 3).join("  ·  ")}  ·  ?`,
      answers: [
        { text: String(sequence[3] - step), correct: false },
        { text: String(sequence[3]), correct: true },
        { text: String(sequence[3] + step), correct: false },
        { text: String(sequence[3] + 1), correct: false }
      ]
    };
  }

  const left = random(6) + state.level;
  const right = random(6) + state.level;
  const same = left === right;
  return {
    prompt: `Are ${left} and ${right} the same?`,
    answers: [
      { text: "Same", correct: same },
      { text: "Different", correct: !same }
    ]
  };
}

function startRound() {
  clearInterval(state.timerId);
  state.seconds = 15 + state.level * 3;
  $("#timer").textContent = state.seconds;
  $("#roundLabel").textContent = `Round ${state.round} / 5`;
  $("#modeLabel").textContent = modeNames[state.mode];

  const puzzle = makePuzzle();
  $("#prompt").innerHTML = puzzle.display ? `${puzzle.prompt}<br>${puzzle.display}` : puzzle.prompt;
  const answers = $("#answers");
  answers.innerHTML = "";
  puzzle.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer.text;
    button.addEventListener("click", () => finishRound(answer.correct));
    answers.appendChild(button);
  });

  state.timerId = setInterval(() => {
    state.seconds--;
    $("#timer").textContent = state.seconds;
    if (state.seconds <= 0) finishRound(false);
  }, 1000);
}

function finishRound(correct) {
  clearInterval(state.timerId);
  if (correct) state.score += (100 + state.seconds * 3) * state.level;
  $("#resultTitle").textContent = correct ? "Nice work." : "Keep training.";
  $("#resultText").textContent = correct
    ? `Correct. You earned ${(100 + state.seconds * 3) * state.level} points.`
    : "That one got away. Reset, refocus, and try the next challenge.";
  $("#nextButton").textContent = state.round >= 5 ? "View session" : "Next round";
  showScreen("result");
}

document.querySelectorAll(".mode-card").forEach((card) => {
  card.addEventListener("click", () => {
    state.mode = card.dataset.mode;
    state.round = 1;
    state.score = 0;
    showScreen("game");
    startRound();
  });
});

document.querySelectorAll(".difficulty").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".difficulty").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-checked", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-checked", "true");
    state.level = Number(button.dataset.level);
  });
});

$("#nextButton").addEventListener("click", () => {
  if (state.round >= 5) {
    $("#xp").textContent = `${state.score} XP`;
    showScreen("home");
    return;
  }
  state.round++;
  showScreen("game");
  startRound();
});

$("#backButton").addEventListener("click", () => {
  clearInterval(state.timerId);
  showScreen("home");
});

$("#soundButton").addEventListener("click", () => {
  state.sound = !state.sound;
  $("#soundButton").textContent = state.sound ? "🔊" : "🔇";
});

const themeButton = $("#themeButton");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "☀️" : "🌙";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  localStorage.setItem("brain-trauma-theme", theme);
}

themeButton.addEventListener("click", () => {
  setTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

const savedTheme = localStorage.getItem("brain-trauma-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
setTheme(savedTheme || preferredTheme);
