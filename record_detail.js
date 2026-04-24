const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

if (!id) {
  alert("Invalid record ID");
  window.location.href = "records.html";
}

fetch(`get_single_record.php?id=${id}`)
  .then(res => res.json())
  .then(r => {

    if (!r || !r.id) {
      document.getElementById("detail").innerHTML = "<p>No record found.</p>";
      return;
    }

    const scores = r.scores || {};

    document.getElementById("detail").innerHTML = `
      <div class="record-card">

        <!-- FIX: HINDI NA DB ID -->
        <div class="record-date">
          Assessment Result
        </div>

        <div class="record-program">🥇 ${r.top1 || "-"}</div>

        <div class="record-desc">
          🥈 ${r.top2 || "-"}<br>
          🥉 ${r.top3 || "-"}
        </div>

        <div class="result-section-title">Skill Breakdown</div>

        ${
          Object.keys(scores).length
            ? Object.entries(scores).map(([k, v]) => `
                <div class="score-row">

                  <div class="score-row-label">
                    <span>${k}</span>
                    <span>${(v * 100).toFixed(1)}%</span>
                  </div>

                  <div class="score-track">
                    <div class="score-fill" style="width:${v * 100}%"></div>
                  </div>

                </div>
              `).join("")
            : "<p>No skill data available.</p>"
        }

      </div>
    `;
  })
  .catch(err => {
    console.error(err);
    document.getElementById("detail").innerHTML = "<p>Error loading record.</p>";
  });

function goBack() {
  window.location.href = "records.html";
}