const healthDot = document.querySelector("#health-dot");
const healthLabel = document.querySelector("#health-label");
const apiStatus = document.querySelector("#api-status");
const apiDetail = document.querySelector("#api-detail");
const apiDot = document.querySelector("#api-dot");

function setHealth(healthy, label, detail) {
  const color = healthy ? "#54c58a" : "#d49b3e";
  healthDot.style.background = color;
  apiDot.style.background = color;
  healthLabel.textContent = label;
  apiStatus.textContent = healthy ? "Online" : "Unavailable";
  apiDetail.textContent = detail;
}

async function checkHealth() {
  try {
    const response = await fetch("/api/health", {
      headers: { Accept: "application/json" },
      cache: "no-store"
    });
    if (!response.ok) throw new Error("Health check returned an error.");
    const result = await response.json();
    if (result.status !== "ok") throw new Error("Service is not ready.");
    setHealth(true, "API online", "Backend health check passed.");
  } catch {
    setHealth(false, "API unavailable", "The backend health check could not be completed.");
  }
}

checkHealth();
