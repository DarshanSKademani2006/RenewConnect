let currentUser = localStorage.getItem("rc_user") || "Community Member";
let solarChart = null;
let savingChart = null;

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderKnowledge("ALL", "");
  renderSolutions("ALL");
  renderComparison();
  renderPractices("ALL");
  renderDirectory();
  renderCampaigns();
  loadCommunityPosts();
  loadDashboard();
  initForms();
});

function initNavigation() {
  const navBtns = document.querySelectorAll("[data-target]");
  const navLinks = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      navigateTo(target);
      if (navLinks) navLinks.classList.remove("open");
    });
  });
}

function navigateTo(sectionId) {
  document.querySelectorAll(".module-section").forEach(sec => {
    sec.classList.remove("active");
  });

  const targetSec = document.getElementById(sectionId);
  if (targetSec) targetSec.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.getAttribute("data-target") === sectionId
    );
  });

  if (sectionId === "dashboard") {
    loadDashboard();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function logUserActivity(type, title, details = "") {
  try {
    await fetch("/api/dashboard/activity", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_user: currentUser,
        activity_type: type,
        item_title: title,
        details: details
      })
    });
  } catch (err) {
    console.warn("Activity log skipped:", err);
  }
}

async function saveResourceItem(title, category, url = "#") {
  try {
    const res = await fetch("/api/dashboard/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_user: currentUser,
        resource_title: title,
        resource_category: category,
        resource_url: url
      })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.detail || "Could not save resource");
    }

    alert(data.message || "Resource saved successfully.");
    await loadDashboard();

  } catch (err) {
    alert("Could not save resource: " + err.message);
  }
}

function renderKnowledge(categoryFilter, searchText) {
  const grid = document.getElementById("knowledgeGrid");
  const q = searchText.toLowerCase().trim();

  const filtered = KNOWLEDGE_TOPICS.filter(topic => {
    const matchCat =
      categoryFilter === "ALL" || topic.id === categoryFilter;

    const matchText =
      !q ||
      topic.title.toLowerCase().includes(q) ||
      topic.intro.toLowerCase().includes(q) ||
      topic.applications.join(" ").toLowerCase().includes(q);

    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="card">
        <p>No matching renewable energy topics found. Try clearing filters.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(topic => `
    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
        ${topic.svg}
        <span class="badge">${topic.category}</span>
      </div>

      <h3>${topic.title}</h3>

      <p style="color:var(--text-muted); font-size:0.93rem; margin-bottom:1rem;">
        ${topic.tagline}
      </p>

      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <button class="btn btn-primary btn-sm"
          onclick="openTopicModal('${topic.id}')">
          Explore Details
        </button>

        <button class="btn btn-outline btn-sm"
          onclick="saveResourceItem('${topic.title} Guide', 'Knowledge Centre')">
          Save Topic
        </button>
      </div>
    </div>
  `).join("");
}

function openTopicModal(topicId) {
  const topic = KNOWLEDGE_TOPICS.find(t => t.id === topicId);
  if (!topic) return;

  logUserActivity("Viewed Topic", topic.title, "Knowledge Centre");

  const modalBody = document.getElementById("modalContent");

  modalBody.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
      <div>
        <span class="badge">${topic.category}</span>
        <h2 style="color:var(--primary-dark); margin-top:0.3rem;">
          ${topic.title}
        </h2>
      </div>
      ${topic.svg}
    </div>

    <p><strong>Introduction:</strong> ${topic.intro}</p><br>

    <p><strong>How It Works:</strong> ${topic.howItWorks}</p><br>

    <p><strong>Types & Technologies:</strong></p>
    <ul class="detail-list">
      ${topic.types.map(x => `<li>${x}</li>`).join("")}
    </ul>

    <p><strong>Practical Applications:</strong></p>
    <ul class="detail-list">
      ${topic.applications.map(x => `<li>${x}</li>`).join("")}
    </ul>

    <p><strong>Advantages:</strong></p>
    <ul class="detail-list">
      ${topic.advantages.map(x => `<li>${x}</li>`).join("")}
    </ul>

    <p><strong>Limitations:</strong></p>
    <ul class="detail-list">
      ${topic.limitations.map(x => `<li>${x}</li>`).join("")}
    </ul>

    <div class="alert alert-info">
      <strong>Real-World Example:</strong> ${topic.example}
    </div>

    <div style="margin-top:1.25rem; display:flex; gap:0.6rem; justify-content:flex-end;">
      <button class="btn btn-outline btn-sm"
        onclick="saveResourceItem('${topic.title} Guide', 'Knowledge Centre')">
        Save to Dashboard
      </button>

      <button class="btn btn-primary btn-sm" onclick="closeModal()">
        Close
      </button>
    </div>
  `;

  document.getElementById("topicModal").classList.add("open");
}

function closeModal() {
  document.getElementById("topicModal").classList.remove("open");
}

function renderSolutions(audience) {
  const grid = document.getElementById("solutionsGrid");

  const filtered = SOLUTIONS_DATA.filter(solution =>
    audience === "ALL" || solution.audience === audience
  );

  grid.innerHTML = filtered.map(solution => `
    <div class="card">
      <span class="badge">${solution.audience}</span>

      <h3 style="margin-top:0.5rem;">${solution.title}</h3>

      <p style="font-size:0.9rem; margin-bottom:0.4rem;">
        <strong>Requirements:</strong> ${solution.requirements}
      </p>

      <p style="font-size:0.9rem; margin-bottom:0.4rem;">
        <strong>Applications:</strong> ${solution.applications}
      </p>

      <p style="font-size:0.9rem; margin-bottom:0.4rem;">
        <strong>Benefits:</strong> ${solution.benefits}
      </p>

      <p style="font-size:0.9rem; margin-bottom:0.4rem;">
        <strong>Limitations:</strong> ${solution.limitations}
      </p>

      <p style="font-size:0.9rem; color:var(--primary-dark); font-weight:600; margin-bottom:0.8rem;">
        Indicative Cost: ${solution.costRange}
      </p>

      <button class="btn btn-outline btn-sm"
        onclick="saveResourceItem('${solution.title}', 'Solutions Guide (${solution.audience})')">
        Save Solution
      </button>
    </div>
  `).join("");
}

function renderComparison() {
  const tbody = document.getElementById("comparisonBody");

  tbody.innerHTML = COMPARISON_DATA.map(row => `
    <tr>
      <td><strong>${row.tech}</strong></td>
      <td>${row.bestScale}</td>
      <td>${row.applications}</td>
      <td>${row.advantages}</td>
      <td>${row.limitations}</td>
      <td><span class="badge">${row.suitability}</span></td>
    </tr>
  `).join("");
}

function renderPractices(category) {
  const grid = document.getElementById("practicesGrid");

  const filtered = PRACTICES_DATA.filter(practice =>
    category === "ALL" || practice.category === category
  );

  grid.innerHTML = filtered.map(practice => `
    <div class="card">
      <span class="badge">${practice.category}</span>

      <h3 style="margin-top:0.5rem;">${practice.title}</h3>

      <p style="font-size:0.92rem; margin-bottom:0.45rem;">
        <strong>What to do:</strong> ${practice.what}
      </p>

      <p style="font-size:0.92rem; margin-bottom:0.45rem;">
        <strong>Why it matters:</strong> ${practice.why}
      </p>

      <p style="font-size:0.92rem; margin-bottom:0.85rem;">
        <strong>How to implement:</strong> ${practice.how}
      </p>

      <button class="btn btn-primary btn-sm"
        onclick="markPracticeDone('${practice.title}')">
        Mark Practice Adopted
      </button>
    </div>
  `).join("");
}

async function markPracticeDone(title) {
  try {
    const res = await fetch("/api/practices/adopt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_user: currentUser,
        practice_title: title
      })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.detail || "Could not save this practice");
    }

    alert(
      data.message ||
      (data.already_adopted
        ? "You have already adopted this practice."
        : "Practice saved to your dashboard.")
    );

    await loadDashboard();

  } catch (err) {
    alert("Unable to save practice: " + err.message);
  }
}

function renderDirectory() {
  const grid = document.getElementById("directoryGrid");

  grid.innerHTML = SCHEMES_DIRECTORY.map(item => `
    <div class="card">
      <span class="badge">${item.jurisdiction}</span>

      <h3 style="margin-top:0.5rem;">${item.name}</h3>

      <p style="font-size:0.92rem; color:var(--text-muted); margin-bottom:0.75rem;">
        ${item.summary}
      </p>

      <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0.85rem;">
        Last Verified: <strong>${item.lastVerified}</strong>
      </p>

      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        <a href="${item.url}" target="_blank" rel="noopener noreferrer"
          class="btn btn-primary btn-sm"
          onclick="logUserActivity('Visited Official Portal', '${item.name}', '${item.url}')">
          Visit Official Portal ↗
        </a>

        <button class="btn btn-outline btn-sm"
          onclick="saveResourceItem('${item.name}', 'Government Scheme', '${item.url}')">
          Save Link
        </button>
      </div>
    </div>
  `).join("");
}

function renderCampaigns() {
  const grid = document.getElementById("campaignsGrid");

  grid.innerHTML = COMMUNITY_CAMPAIGNS.map(campaign => `
    <div class="card">
      <span class="badge">${campaign.type}</span>

      <h3 style="margin-top:0.5rem;">${campaign.title}</h3>

      <p style="font-size:0.85rem; color:var(--primary-dark); font-weight:600; margin-bottom:0.4rem;">
        ${campaign.schedule}
      </p>

      <p style="font-size:0.92rem; color:var(--text-muted); margin-bottom:0.8rem;">
        ${campaign.details}
      </p>

      <button class="btn btn-outline btn-sm"
        onclick="joinCampaign('${campaign.title}')">
        Participate / Pledge
      </button>
    </div>
  `).join("");
}

async function joinCampaign(title) {
  try {
    const res = await fetch("/api/campaigns/participate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_user: currentUser,
        campaign_title: title
      })
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.detail || "Could not record campaign participation");
    }

    alert(
      data.message ||
      (data.already_joined
        ? "You have already joined this campaign."
        : "Your participation has been recorded.")
    );

    await loadDashboard();

  } catch (err) {
    alert("Unable to join campaign: " + err.message);
  }
}

async function loadCommunityPosts() {
  const list = document.getElementById("communityPostsList");

  try {
    const res = await fetch("/api/community");
    const items = await res.json();

    if (!res.ok) {
      throw new Error("Unable to load community posts");
    }

    list.innerHTML = items.map(item => `
      <div class="card" style="margin-bottom:0.85rem;">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.4rem;">
          <span class="badge">${item.activity_type}</span>
          <span style="font-size:0.82rem; color:var(--text-muted);">
            ${item.participant_name} • ${item.role}
          </span>
        </div>

        <h4 style="margin:0.45rem 0 0.3rem; color:var(--primary-dark);">
          ${item.title}
        </h4>

        <p style="font-size:0.92rem;">${item.description}</p>
      </div>
    `).join("");

  } catch (err) {
    list.innerHTML = `
      <p class="alert alert-error">Unable to load community posts.</p>
    `;
  }
}

function initForms() {
  let activeKCat = "ALL";

  const kSearch = document.getElementById("knowledgeSearch");

  document.querySelectorAll("#knowledgeFilters .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#knowledgeFilters .pill").forEach(b => {
        b.classList.remove("active");
      });

      btn.classList.add("active");
      activeKCat = btn.dataset.cat;

      renderKnowledge(activeKCat, kSearch.value);
    });
  });

  kSearch.addEventListener("input", () => {
    renderKnowledge(activeKCat, kSearch.value);
  });

  document.querySelectorAll("#solutionFilters .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#solutionFilters .pill").forEach(b => {
        b.classList.remove("active");
      });

      btn.classList.add("active");
      renderSolutions(btn.dataset.aud);
    });
  });

  document.querySelectorAll("#practiceFilters .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#practiceFilters .pill").forEach(b => {
        b.classList.remove("active");
      });

      btn.classList.add("active");
      renderPractices(btn.dataset.pcat);
    });
  });

  document.getElementById("solarForm").addEventListener("submit", async e => {
    e.preventDefault();

    const payload = {
      monthly_units_kwh: parseFloat(document.getElementById("solarUnits").value),
      rooftop_area_sqft: parseFloat(document.getElementById("solarArea").value),
      location: document.getElementById("solarLocation").value,
      tariff_inr_per_kwh: parseFloat(document.getElementById("solarTariff").value)
    };

    const resBox = document.getElementById("solarResult");

    try {
      const res = await fetch("/api/tools/solar-estimator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Invalid input");
      }

      logUserActivity(
        "Used Solar Estimator",
        `${data.recommended_capacity_kw} kW System`,
        payload.location
      );

      resBox.innerHTML = `
        <div class="alert alert-success">
          <h4>Estimated Solar System Capacity: ${data.recommended_capacity_kw} kW</h4>

          <p>
            Est. Monthly Generation:
            <strong>${data.est_monthly_generation_kwh} kWh</strong>
            |
            Est. Monthly Savings:
            <strong>₹${data.est_monthly_savings_inr}</strong>
            (₹${data.est_annual_savings_inr}/yr)
          </p>

          <p>
            Indicative Pre-Subsidy Cost:
            <strong>₹${Number(data.est_gross_cost_inr).toLocaleString()}</strong>
            |
            Est. Annual CO₂ Offset:
            <strong>${data.est_annual_co2_kg} kg</strong>
          </p>

          ${data.area_limited ? `
            <p style="color:#92400e; margin-top:0.3rem;">
              Note: System size was capped based on your available rooftop area
              (${data.max_capacity_by_area_kw} kW max).
            </p>
          ` : ""}
        </div>

        <div style="margin-top:0.75rem; font-size:0.85rem; color:var(--text-muted);">
          <strong>Calculation Assumptions & Scope:</strong>
          <ul class="detail-list">
            ${(data.assumptions || []).map(a => `<li>${a}</li>`).join("")}
          </ul>
        </div>
      `;

      renderSolarChart(
        payload.monthly_units_kwh,
        data.est_monthly_generation_kwh
      );

    } catch (err) {
      resBox.innerHTML = `
        <div class="alert alert-error">Error: ${err.message}</div>
      `;
    }
  });

  document.getElementById("savingForm").addEventListener("submit", async e => {
    e.preventDefault();

    const payload = {
      monthly_units_kwh: parseFloat(document.getElementById("saveUnits").value),
      tariff_inr_per_kwh: parseFloat(document.getElementById("saveTariff").value),
      led_upgrade: document.getElementById("chkLed").checked,
      bldc_fans: document.getElementById("chkBldc").checked,
      solar_water_heater: document.getElementById("chkSwh").checked,
      standby_power_cut: document.getElementById("chkStandby").checked,
      five_star_ac: document.getElementById("chkAc").checked
    };

    const resBox = document.getElementById("savingResult");

    try {
      const res = await fetch("/api/tools/energy-saving", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Invalid input");
      }

      logUserActivity(
        "Used Energy Saving Tool",
        `Saved ~${data.estimated_saved_kwh} kWh/mo`,
        `₹${data.annual_savings_inr}/yr`
      );

      resBox.innerHTML = `
        <div class="alert alert-success">
          <h4>
            Estimated Monthly Savings:
            ${data.estimated_saved_kwh} kWh
            (₹${data.monthly_savings_inr}/month)
          </h4>

          <p>
            Projected New Usage:
            <strong>${data.projected_monthly_kwh} kWh/month</strong>
            |
            Annual Savings:
            <strong>₹${data.annual_savings_inr}</strong>
            |
            Annual CO₂ Cut:
            <strong>${data.annual_co2_kg} kg</strong>
          </p>
        </div>

        ${(data.breakdown || []).length
          ? `
            <ul class="detail-list" style="margin-top:0.6rem; font-size:0.88rem;">
              ${data.breakdown.map(b => `
                <li>
                  <strong>${b.measure}:</strong>
                  -${b.saved_kwh} kWh/mo (${b.basis})
                </li>
              `).join("")}
            </ul>
          `
          : `
            <p style="margin-top:0.5rem; font-size:0.9rem;">
              Select at least one improvement checkbox above to see savings breakdown.
            </p>
          `
        }

        <p style="font-size:0.83rem; color:var(--text-muted); margin-top:0.5rem;">
          <em>${data.disclaimer || ""}</em>
        </p>
      `;

      renderSavingChart(
        data.original_monthly_kwh,
        data.projected_monthly_kwh
      );

    } catch (err) {
      resBox.innerHTML = `
        <div class="alert alert-error">Error: ${err.message}</div>
      `;
    }
  });

  document.getElementById("communityForm").addEventListener("submit", async e => {
    e.preventDefault();

    const payload = {
      participant_name: document.getElementById("commName").value,
      role: document.getElementById("commRole").value,
      activity_type: document.getElementById("commType").value,
      title: document.getElementById("commTitle").value,
      description: document.getElementById("commDesc").value
    };

    const msgBox = document.getElementById("commMsg");

    try {
      const res = await fetch("/api/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Submission failed");
      }

      msgBox.innerHTML = `
        <div class="alert alert-success">${data.message}</div>
      `;

      e.target.reset();

      logUserActivity(
        "Shared Community Post",
        payload.title,
        payload.activity_type
      );

      loadCommunityPosts();

    } catch (err) {
      msgBox.innerHTML = `
        <div class="alert alert-error">${err.message}</div>
      `;
    }
  });

  document.getElementById("feedbackForm").addEventListener("submit", async e => {
    e.preventDefault();

    const payload = {
      name: document.getElementById("fbName").value,
      email: document.getElementById("fbEmail").value,
      category: document.getElementById("fbCategory").value,
      rating: parseInt(document.getElementById("fbRating").value),
      message: document.getElementById("fbMessage").value
    };

    const msgBox = document.getElementById("fbMsg");

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Could not submit feedback");
      }

      msgBox.innerHTML = `
        <div class="alert alert-success">${data.message}</div>
      `;

      e.target.reset();

      logUserActivity(
        "Submitted Feedback",
        payload.category,
        `Rating: ${payload.rating}/5`
      );

      loadDashboard();

    } catch (err) {
      msgBox.innerHTML = `
        <div class="alert alert-error">${err.message}</div>
      `;
    }
  });
}

function renderSolarChart(currentKwh, solarKwh) {
  const ctx = document.getElementById("solarChart").getContext("2d");

  if (solarChart) solarChart.destroy();

  solarChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "Current Monthly Usage",
        "Estimated Solar Generation",
        "Remaining Grid Import"
      ],
      datasets: [{
        label: "Electricity (kWh / month)",
        data: [
          currentKwh,
          solarKwh,
          Math.max(0, currentKwh - solarKwh)
        ],
        backgroundColor: ["#64748b", "#15803d", "#0ea5e9"],
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      }
    }
  });
}

function renderSavingChart(beforeKwh, afterKwh) {
  const ctx = document.getElementById("savingChart").getContext("2d");

  if (savingChart) savingChart.destroy();

  savingChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: [
        "Projected Monthly Usage (kWh)",
        "Estimated Monthly Savings (kWh)"
      ],
      datasets: [{
        data: [
          afterKwh,
          Math.max(0, beforeKwh - afterKwh)
        ],
        backgroundColor: ["#94a3b8", "#16a34a"]
      }]
    },
    options: {
      responsive: true
    }
  });
}

function updateProfileName() {
  const inp = document.getElementById("profileNameInput").value.trim();

  if (inp.length >= 2) {
    currentUser = inp;
    localStorage.setItem("rc_user", currentUser);
    loadDashboard();
  }
}

async function loadDashboard() {
  const profileInput = document.getElementById("profileNameInput");

  if (profileInput) {
    profileInput.value = currentUser;
  }

  try {
    const res = await fetch(
      `/api/dashboard/${encodeURIComponent(currentUser)}`
    );

    if (!res.ok) {
      throw new Error("Unable to load dashboard");
    }

    const data = await res.json();

    document.getElementById("statViewed").textContent =
      data.stats.viewed_count;

    document.getElementById("statSaved").textContent =
      data.stats.saved_count;

    document.getElementById("statCommunity").textContent =
      data.stats.community_posts;

    document.getElementById("statFeedback").textContent =
      data.stats.total_feedback;

    const actList = document.getElementById("recentActivityList");
    const participationSummary =
      document.getElementById("participationSummary");

    if (participationSummary) {
      participationSummary.innerHTML = `
        <div class="grid-2" style="margin:0 0 0.8rem;">
          <div class="alert alert-info">
            <strong>Campaigns joined:</strong>
            ${Number(data.campaigns_joined || 0)}
          </div>

          <div class="alert alert-info">
            <strong>Practices adopted:</strong>
            ${Number(data.practices_adopted || 0)}
          </div>
        </div>
      `;
    }

    if (!data.activities || data.activities.length === 0) {
      actList.innerHTML = `
        <p style="color:var(--text-muted);">
          No tracked activities yet. Explore Knowledge Centre topics,
          run a calculator, or adopt a sustainable practice!
        </p>
      `;
    } else {
      actList.innerHTML = data.activities.map(activity => `
        <div style="padding:0.65rem 0; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; gap:0.5rem;">
          <div>
            <span class="badge">${activity.activity_type}</span>

            <strong style="margin-left:0.4rem;">
              ${activity.item_title}
            </strong>

            <div style="font-size:0.82rem; color:var(--text-muted);">
              ${activity.details || ""}
            </div>
          </div>

          <span style="font-size:0.78rem; color:var(--text-muted);">
            ${activity.created_at}
          </span>
        </div>
      `).join("");
    }

    const savedList = document.getElementById("savedResourcesList");

    if (!data.saved_resources || data.saved_resources.length === 0) {
      savedList.innerHTML = `
        <p style="color:var(--text-muted);">
          No saved items yet. Click "Save Topic" or "Save Link"
          in any module to bookmark resources here.
        </p>
      `;
    } else {
      savedList.innerHTML = data.saved_resources.map(resource => `
        <div style="padding:0.65rem 0; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <div>
            <span class="badge">${resource.resource_category}</span>

            <strong style="margin-left:0.4rem;">
              ${resource.resource_title}
            </strong>
          </div>

          <button class="btn btn-outline btn-sm"
            onclick="removeSaved(${resource.id})">
            Remove
          </button>
        </div>
      `).join("");
    }

  } catch (err) {
    console.error("Dashboard load error:", err);
  }
}

async function removeSaved(id) {
  try {
    const res = await fetch(`/api/dashboard/save/${id}`, {
      method: "DELETE"
    });

    if (!res.ok) {
      throw new Error("Could not remove saved resource");
    }

    await loadDashboard();

  } catch (err) {
    alert(err.message);
  }
}