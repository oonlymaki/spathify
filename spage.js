document.addEventListener("DOMContentLoaded", () => {
  loadSuggestions();
  setupButton();
});

function loadSuggestions() {

  const data = JSON.parse(localStorage.getItem("assessment_features") || "{}");
  const result = JSON.parse(localStorage.getItem("final_result") || "[]");

  const container = document.querySelector(".skills-container");
  if (!container) return;

  container.innerHTML = "";

  let jobSkills = {};

  if (result.length > 0) {
    try {
      jobSkills = typeof result[0].skills === "string"
        ? JSON.parse(result[0].skills)
        : result[0].skills || {};
    } catch {
      jobSkills = {};
    }
  }

  let entries = Object.entries(data);
  let filtered = entries;

  if (Object.keys(data).length === 0) return;

  if (Object.keys(jobSkills).length > 0) {
    const temp = entries.filter(([skill]) => skill in jobSkills);
    filtered = temp.length >= 3 ? temp : entries;
  }

  let weakest = filtered
    .map(([skill, value]) => ({
      skill,
      value,
      weighted: jobSkills[skill] ? value * jobSkills[skill] : value
    }))
    .sort((a, b) => a.weighted - b.weighted)
    .slice(0, 4);

  if (weakest.length < 3) {
    weakest = Object.entries(data)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 4);
  }

  const suggestions = {
  logic: "Practice solving logic puzzles and coding challenges like pattern recognition, flowcharts, and basic algorithms to strengthen structured thinking.",
  
  analysis: "Train analytical thinking by breaking real-world problems into smaller parts and comparing possible solutions before deciding.",
  
  uiux: "Improve UI/UX skills by studying real app interfaces, focusing on spacing, color harmony, and user-friendly navigation design.",
  
  network: "Study how data flows in networks by learning basic TCP/IP concepts and practicing network diagram interpretation.",
  
  security: "Strengthen cybersecurity awareness by learning common threats like phishing, malware, and practicing safe browsing habits.",
  
  hardware: "Enhance hardware skills by practicing PC troubleshooting, identifying components, and doing basic assembly and diagnostics.",
  
  creativity: "Develop creativity by doing brainstorming exercises, redesigning existing apps, and exploring multiple solutions to one problem.",
  
  critical: "Improve critical thinking by evaluating arguments, comparing pros and cons, and questioning assumptions before making decisions.",
  
  adaptability: "Build adaptability by exposing yourself to new tools, technologies, and problem types regularly to improve flexibility in learning.",
  
  collaboration: "Enhance teamwork skills by participating in group projects, practicing clear communication, and actively listening to others' ideas.",
  
  digital: "Strengthen digital skills by exploring productivity tools, online platforms, and improving efficiency in using software applications."
};

  const icons = {
    logic: "fa-code",
    analysis: "fa-chart-line",
    uiux: "fa-palette",
    network: "fa-network-wired",
    hardware: "fa-microchip",
    security: "fa-shield-alt"
  };

  weakest.forEach(({ skill }) => {

    const card = document.createElement("div");
    card.className = "skill-card";

    card.innerHTML = `
      <i class="fas ${icons[skill] || "fa-star"} skill-icon"></i>
      <h3>${skill.toUpperCase()}</h3>
      <p>${suggestions[skill] || "Keep improving this skill"}</p>
    `;

    container.appendChild(card);
  });
}

function setupButton() {

  const btn = document.getElementById("actionBtn");
  const user = JSON.parse(localStorage.getItem("user_session"));
  const result = JSON.parse(localStorage.getItem("final_result") || "[]");
  const scores = JSON.parse(localStorage.getItem("assessment_features") || "{}");

  if (!btn) return;

  if (user && user.id) {

    btn.textContent = "Save Assessment";

    btn.onclick = async () => {

      btn.disabled = true;
      btn.textContent = "Saving...";

      try {

        const payload = {
          user_id: user.id,
          top1: result[0]?.title || null,
          top2: result[1]?.title || null,
          top3: result[2]?.title || null,
          scores: scores
        };

        const res = await fetch("spage.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || "Save failed");
        }

        window.location.href = "Thank-you.html";

      } catch (err) {
        console.error(err);
        alert("Failed to save assessment.");

        btn.disabled = false;
        btn.textContent = "Save Assessment";
      }
    };

  } else {
    btn.textContent = "Exit";

    btn.onclick = () => {
      window.location.href = "Thank-you.html";
    };
  }
}