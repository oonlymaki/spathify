let userId = null;

function getUser() {
  const session = JSON.parse(localStorage.getItem("user_session"));
  if (!session) return null;

  userId = session.id;
  return session;
}

window.addEventListener("load", loadRecords);

function loadRecords() {

  const list = document.getElementById("records-list");
  const user = getUser();

  if (!list) return;

  if (!user) {
    list.innerHTML = "<div class='empty-state'>Login required</div>";
    return;
  }

  fetch("get_records.php?user_id=" + userId)
    .then(res => res.json())
    .then(records => {

      if (!records.length) {
        list.innerHTML = "<div class='empty-state'>No records yet</div>";
        return;
      }

      list.innerHTML = records.map((r, index) => {

        // ⭐ PER USER NUMBER (FIXED)
        const displayNo = String(index + 1).padStart(3, "0");

        return `
          <div class="record-card" onclick="viewRecord(${r.id})">

            <div class="record-date">
              Assessment #${displayNo} • ${r.created_at}
            </div>

            <div class="record-program">🥇 ${r.top1}</div>

            <div class="record-desc">
              🥈 ${r.top2} • 🥉 ${r.top3}
            </div>

            <div style="margin-top:8px; font-size:12px; color:rgba(255,255,255,0.4)">
              Click to view details →
            </div>

          </div>
        `;
      }).join("");
    })
    .catch(err => {
      console.error(err);
      list.innerHTML = "<div class='empty-state'>Error loading records</div>";
    });
}

function viewRecord(id) {
  window.location.href = `record_detail.html?id=${id}`;
}

function backToMenu() {
  window.location.href = "menu.html";
}