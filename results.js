import { computeCareerMatches } from "./engine.js";

function loadResult() {

  const container = document.querySelector(".scrollable");

  if (!container) {
    console.error("Missing .scrollable container");
    return;
  }

  const userFeatures =
    JSON.parse(localStorage.getItem("assessment_features") || "{}");

  if (!userFeatures || Object.keys(userFeatures).length === 0) {
    container.innerHTML = "<p>No assessment data found.</p>";
    return;
  }

  fetch("api.php")
    .then(res => {
      if (!res.ok) throw new Error("API error");
      return res.json();
    })
    .then(careers => {

      const ranked = computeCareerMatches(userFeatures, careers);

let top3 = ranked.slice(0, 3);

const bestScore = top3[0]?.score || 1;

top3 = top3.map(job => ({
  ...job,
  percent: (job.score / bestScore) * 100
}));

      localStorage.setItem("final_result", JSON.stringify(top3));

      container.innerHTML = top3.map((job, i) => `
  <div class="career-card">

    <div class="left">
      <div class="rank">#${i + 1}</div>
      <div class="icon">${job.icon || ""}</div>

      <div class="info">
        <div class="name">${job.title}</div>
        <div class="desc">${job.description || ""}</div>
      </div>
    </div>

    <div class="score" data-score="${job.percent}">
      ${job.percent.toFixed(1)}%
    </div>

  </div>
`).join("");

    })
    .catch(err => {
      console.error(err);
      container.innerHTML = "<p>Error loading careers.</p>";
    });
}
setTimeout(() => {
  document.querySelectorAll(".score").forEach(el => {
    const val = parseFloat(el.dataset.score);

    if (val >= 80) {
      el.classList.add("high");
    } else if (val >= 50) {
      el.classList.add("mid");
    } else {
      el.classList.add("low");
    }
  });
}, 50);

loadResult();

window.retakeAssessment = () => {
  window.location.href = "assessment.html";
};

window.goToSuggestions = () => {
  window.location.href = "spage.html";
};