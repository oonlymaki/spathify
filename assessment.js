let shuffledQuestions = [];
let currentQ = 0;
let selections = [];

const SCALE_AGREE = [
  { label: "Strongly Agree", value: 5 },
  { label: "Agree", value: 4 },
  { label: "Neutral", value: 3 },
  { label: "Disagree", value: 2 },
  { label: "Strongly Disagree", value: 1 }
];

const SCALE_RATE = [
  { label: "5 - Excellent", value: 5 },
  { label: "4 - Good", value: 4 },
  { label: "3 - Average", value: 3 },
  { label: "2 - Poor", value: 2 },
  { label: "1 - Very Poor", value: 1 }
];

function shuffle(array) {
  return array
    .map(v => ({ v, r: Math.random() }))
    .sort((a, b) => a.r - b.r)
    .map(({ v }) => v);
}

const questions = [

  { q: "Enjoy solving logical problems.", a: SCALE_AGREE, s: { logic: 5 } },
  { q: "Prefer structured problem solving.", a: SCALE_AGREE, s: { logic: 4 } },
  { q: "Like debugging code issues.", a: SCALE_AGREE, s: { logic: 4 } },
  { q: "Enjoy algorithm-based thinking.", a: SCALE_AGREE, s: { logic: 5 } },
  { q: "Comfortable breaking complex problems into steps.", a: SCALE_AGREE, s: { logic: 4 } },
  { q: "Rate coding confidence.", a: SCALE_RATE, s: { logic: 1 } },
  { q: "Rate logical reasoning ability.", a: SCALE_RATE, s: { logic: 1 } },
  { q: "Can follow step-by-step problem solving.", a: SCALE_AGREE, s: { logic: 3 } },

  { q: "Like analyzing complex situations.", a: SCALE_AGREE, s: { analysis: 5 } },
  { q: "Good at identifying patterns.", a: SCALE_AGREE, s: { analysis: 4 } },
  { q: "Enjoy breaking problems into parts.", a: SCALE_AGREE, s: { analysis: 5 } },
  { q: "Prefer system optimization tasks.", a: SCALE_AGREE, s: { analysis: 4 } },
  { q: "Focus on improving efficiency.", a: SCALE_AGREE, s: { analysis: 3 } },
  { q: "Comfortable evaluating solutions.", a: SCALE_AGREE, s: { analysis: 4 } },
  { q: "Rate analytical thinking.", a: SCALE_RATE, s: { analysis: 1 } },
  { q: "Can compare multiple solutions logically.", a: SCALE_AGREE, s: { analysis: 3 } },

  { q: "Interested in UI design.", a: SCALE_AGREE, s: { uiux: 5 } },
  { q: "Care about visual details.", a: SCALE_AGREE, s: { uiux: 4 } },
  { q: "Focus on user experience.", a: SCALE_AGREE, s: { uiux: 5 } },
  { q: "Enjoy designing interfaces.", a: SCALE_AGREE, s: { uiux: 5 } },
  { q: "Prefer clean and simple layouts.", a: SCALE_AGREE, s: { uiux: 3 } },
  { q: "Like improving app appearance.", a: SCALE_AGREE, s: { uiux: 4 } },
  { q: "Rate UI design skills.", a: SCALE_RATE, s: { uiux: 1 } },
  { q: "Rate creativity in design.", a: SCALE_RATE, s: { uiux: 1 } },

  { q: "Interested in computer networks.", a: SCALE_AGREE, s: { network: 5 } },
  { q: "Curious about system connections.", a: SCALE_AGREE, s: { network: 4 } },
  { q: "Understand how data travels online.", a: SCALE_AGREE, s: { network: 4 } },
  { q: "Comfortable with network systems.", a: SCALE_AGREE, s: { network: 5 } },
  { q: "Like understanding internet structure.", a: SCALE_AGREE, s: { network: 3 } },
  { q: "Interested in connectivity systems.", a: SCALE_AGREE, s: { network: 4 } },
  { q: "Rate networking knowledge.", a: SCALE_RATE, s: { network: 1 } },
  { q: "Rate interest in networking.", a: SCALE_RATE, s: { network: 1 } },

  { q: "Interested in cybersecurity.", a: SCALE_AGREE, s: { security: 5 } },
  { q: "Aware of data protection.", a: SCALE_AGREE, s: { security: 4 } },
  { q: "Can identify system risks.", a: SCALE_AGREE, s: { security: 5, analysis: 2 } },
  { q: "Care about online safety.", a: SCALE_AGREE, s: { security: 4 } },
  { q: "Prefer secure digital environments.", a: SCALE_AGREE, s: { security: 3 } },
  { q: "Interested in protecting systems.", a: SCALE_AGREE, s: { security: 5 } },
  { q: "Rate cybersecurity knowledge.", a: SCALE_RATE, s: { security: 1 } },
  { q: "Rate awareness of threats.", a: SCALE_RATE, s: { security: 1 } },

  { q: "Interested in hardware.", a: SCALE_AGREE, s: { hardware: 5 } },
  { q: "Good at troubleshooting devices.", a: SCALE_AGREE, s: { hardware: 5 } },
  { q: "Comfortable using technical tools.", a: SCALE_AGREE, s: { hardware: 4 } },
  { q: "Enjoy fixing computer issues.", a: SCALE_AGREE, s: { hardware: 5 } },
  { q: "Interested in computer components.", a: SCALE_AGREE, s: { hardware: 4 } },
  { q: "Like hands-on technical work.", a: SCALE_AGREE, s: { hardware: 3 } },
  { q: "Rate hardware skills.", a: SCALE_RATE, s: { hardware: 1 } },
  { q: "Rate troubleshooting ability.", a: SCALE_RATE, s: { hardware: 1 } },

  { q: "Enjoy creating new ideas.", a: SCALE_AGREE, s: { creativity: 5 } },
  { q: "Like thinking outside the box.", a: SCALE_AGREE, s: { creativity: 5 } },
  { q: "Enjoy designing unique solutions.", a: SCALE_AGREE, s: { creativity: 4 } },
  { q: "Prefer innovative approaches.", a: SCALE_AGREE, s: { creativity: 4 } },
  { q: "Like experimenting with new ideas.", a: SCALE_AGREE, s: { creativity: 3 } },
  { q: "Enjoy creative problem solving.", a: SCALE_AGREE, s: { creativity: 4 } },
  { q: "Rate creativity level.", a: SCALE_RATE, s: { creativity: 1 } },
  { q: "Rate ability to generate ideas.", a: SCALE_RATE, s: { creativity: 1 } },

  { q: "Analyze problems before deciding.", a: SCALE_AGREE, s: { critical: 5 } },
  { q: "Evaluate different solutions carefully.", a: SCALE_AGREE, s: { critical: 5 } },
  { q: "Question assumptions.", a: SCALE_AGREE, s: { critical: 4 } },
  { q: "Like logical reasoning in decisions.", a: SCALE_AGREE, s: { critical: 4 } },
  { q: "Compare pros and cons.", a: SCALE_AGREE, s: { critical: 3 } },
  { q: "Prefer evidence-based decisions.", a: SCALE_AGREE, s: { critical: 4 } },
  { q: "Rate critical thinking ability.", a: SCALE_RATE, s: { critical: 1 } },
  { q: "Rate decision-making skills.", a: SCALE_RATE, s: { critical: 1 } },

  { q: "Comfortable learning new tools.", a: SCALE_AGREE, s: { adaptability: 5 } },
  { q: "Adjust quickly to changes.", a: SCALE_AGREE, s: { adaptability: 5 } },
  { q: "Open to new technologies.", a: SCALE_AGREE, s: { adaptability: 4 } },
  { q: "Can handle unexpected situations.", a: SCALE_AGREE, s: { adaptability: 4 } },
  { q: "Like exploring new systems.", a: SCALE_AGREE, s: { adaptability: 3 } },
  { q: "Flexible in different tasks.", a: SCALE_AGREE, s: { adaptability: 4 } },
  { q: "Rate adaptability.", a: SCALE_RATE, s: { adaptability: 1 } },
  { q: "Rate ability to learn fast.", a: SCALE_RATE, s: { adaptability: 1 } },

  { q: "Enjoy working in a team.", a: SCALE_AGREE, s: { collaboration: 5 } },
  { q: "Communicate ideas clearly with others.", a: SCALE_AGREE, s: { collaboration: 5 } },
  { q: "Comfortable sharing responsibilities.", a: SCALE_AGREE, s: { collaboration: 4 } },
  { q: "Listen to others' opinions.", a: SCALE_AGREE, s: { collaboration: 4 } },
  { q: "Work well in group projects.", a: SCALE_AGREE, s: { collaboration: 4 } },
  { q: "Help teammates solve problems.", a: SCALE_AGREE, s: { collaboration: 3 } },
  { q: "Rate teamwork skills.", a: SCALE_RATE, s: { collaboration: 1 } },
  { q: "Rate communication skills.", a: SCALE_RATE, s: { collaboration: 1 } },

  { q: "Comfortable using digital tools.", a: SCALE_AGREE, s: { digital: 5 } },
  { q: "Can learn new software easily.", a: SCALE_AGREE, s: { digital: 5 } },
  { q: "Familiar with online platforms.", a: SCALE_AGREE, s: { digital: 4 } },
  { q: "Can find information online efficiently.", a: SCALE_AGREE, s: { digital: 4 } },
  { q: "Use technology in daily tasks.", a: SCALE_AGREE, s: { digital: 3 } },
  { q: "Understand basic computer operations.", a: SCALE_AGREE, s: { digital: 4 } },
  { q: "Rate digital skills.", a: SCALE_RATE, s: { digital: 1 } },
  { q: "Rate confidence using technology.", a: SCALE_RATE, s: { digital: 1 } },
];

document.addEventListener("DOMContentLoaded", () => {

  shuffledQuestions = pickBalancedQuestions(questions, 24);

  if (!Array.isArray(shuffledQuestions) || shuffledQuestions.length === 0) {
    alert("No questions loaded.");
    return;
  }

  selections = new Array(shuffledQuestions.length).fill(null);
  currentQ = 0;

  loadQuestion();
});

function loadQuestion() {
  const q = shuffledQuestions[currentQ];
  if (!q) return;

  const qt = document.getElementById("question-text");
  const qn = document.getElementById("q-number");
  const choices = document.getElementById("choices");

  qt.textContent = q.q;
  qn.textContent = currentQ + 1;

  const total = shuffledQuestions.length;
  const percent = Math.round(((currentQ + 1) / total) * 100);

  document.getElementById("q-percent").textContent = percent + "%";
  document.getElementById("progress-fill").style.width = percent + "%";

  choices.innerHTML = "";

  q.a.forEach((ans, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = ans.label;

    if (selections[currentQ] === i) btn.classList.add("selected");

    btn.onclick = () => {
      selections[currentQ] = i;

      [...choices.children].forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
    };

    choices.appendChild(btn);
  });
}

window.nextQuestion = function () {
  if (selections[currentQ] === null) return flash();

  currentQ++;

  if (currentQ >= shuffledQuestions.length) {
    calculateResult();
    return;
  }

  loadQuestion();
};

window.goBack = function () {
  if (currentQ === 0) {
    window.location.href = "menu.html";
    return;
  }

  currentQ--;
  loadQuestion();
};

function flash() {
  const el = document.getElementById("question-text");
  el.classList.add("flash-red");
  setTimeout(() => el.classList.remove("flash-red"), 800);
}

function calculateResult() {

  const skills = [
    "logic","analysis","uiux","network","security","hardware",
    "creativity","critical","adaptability","collaboration","digital"
  ];

  const raw = Object.fromEntries(skills.map(s => [s, 0]));
  const max = Object.fromEntries(skills.map(s => [s, 0]));

  shuffledQuestions.forEach((q, i) => {
    const sel = selections[i];
    if (sel === null) return;

    const value = q.a[sel].value;
    const keys = Object.keys(q.s);

    const totalWeight = keys.reduce((a, b) => a + q.s[b], 0);

    keys.forEach(skill => {
      const weight = q.s[skill] / totalWeight;

      raw[skill] += value * weight;
      max[skill] += 5 * weight;
    });
  });

  const normalized = {};

  skills.forEach(k => {
    const score = max[k] ? raw[k] / max[k] : 0;
    normalized[k] = Math.round(score * 100) / 100;
  });

  localStorage.setItem("assessment_features", JSON.stringify(normalized));
  window.location.href = "results.html";
}

function pickBalancedQuestions(all, total = 24) {

  const skills = [
    "logic","analysis","uiux","network","security","hardware",
    "creativity","critical","adaptability","collaboration","digital"
  ];

  const grouped = Object.fromEntries(skills.map(s => [s, []]));

  all.forEach(q => {
    Object.keys(q.s).forEach(skill => {
      if (grouped[skill]) grouped[skill].push(q);
    });
  });

  skills.forEach(skill => grouped[skill] = shuffle(grouped[skill]));

  const result = [];
  const used = new Set();

  const getKey = q => q.q;

  let added = true;

  while (result.length < total && added) {
    added = false;

    for (let skill of skills) {
      const q = grouped[skill].find(x => !used.has(getKey(x)));

      if (q) {
        result.push(q);
        used.add(getKey(q));
        added = true;

        if (result.length >= total) break;
      }
    }
  }

  const remaining = shuffle(all.filter(q => !used.has(getKey(q))));

  while (result.length < total && remaining.length) {
    result.push(remaining.pop());
  }

  return result.slice(0, total);
}