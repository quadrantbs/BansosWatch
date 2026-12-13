const samples = [
  [
    "Missing food package",
    "East district",
    "The distribution log lists 18 packages for Block A. Volunteers counted 17 at the pickup point. One household is still waiting.",
    "pending",
  ],
  [
    "Duplicate registration",
    "Central district",
    "The same household appears twice on the April list under adjacent block numbers. The local team requested a review.",
    "pending",
  ],
  [
    "Pickup point closed",
    "South district",
    "Residents arrived during posted opening hours and found the collection desk closed.",
    "verified",
  ],
  [
    "Delayed monthly payment",
    "West district",
    "The payment window ended on Friday. Two families report that their transfers are still pending.",
    "pending",
  ],
  [
    "Incomplete address",
    "North district",
    "The supplied building number could not be located on the delivery route.",
    "rejected",
    "No block or street was provided.",
  ],
  [
    "Damaged supplies",
    "West district",
    "Two cartons were damaged in transit. The depot confirmed the count and recorded a replacement request.",
    "verified",
  ],
].map(([title, area, summary, status, reason], i) => ({
  title,
  area,
  summary,
  status,
  reason,
  id: "BW-" + (1048 - i),
}));
const byId = (id) => document.getElementById(id);
const form = document.querySelector("form");
const message = document.querySelector("[role=status]");
const reason = byId("reason");
let reports, filter, selected;
function chip(status) {
  const span = document.createElement("span");
  span.className = status;
  span.textContent = status;
  return span;
}
function render() {
  const visible = reports.filter((r) => filter === "all" || r.status === filter);
  const nav = document.querySelector("nav");
  nav.replaceChildren();
  for (const status of ["all", "pending", "verified", "rejected"]) {
    const button = document.createElement("button");
    const count = reports.filter((r) => status === "all" || r.status === status).length;
    button.append(chip(status), String(count));
    button.setAttribute("aria-pressed", filter === status);
    button.onclick = () => {
      filter = status;
      selected = null;
      render();
      nav.querySelector("[aria-pressed=true]").focus();
    };
    nav.append(button);
  }
  const queue = byId("queue");
  queue.replaceChildren();
  selected = visible.includes(selected) ? selected : visible[0];
  byId("total").textContent = visible.length + " of " + reports.length;
  if (!selected) queue.textContent = "No reports in this queue.";
  for (const report of visible) {
    const row = document.createElement("button");
    row.setAttribute("aria-pressed", report === selected);
    const text = document.createElement("div");
    const label = document.createElement("b");
    label.textContent = report.title;
    const subtitle = document.createElement("p");
    subtitle.textContent = report.id + "  /  " + report.area;
    text.append(label, subtitle);
    row.append(text, chip(report.status));
    row.onclick = () => {
      selected = report;
      render();
      queue.querySelector("[aria-pressed=true]").focus();
      if (matchMedia("(max-width:760px)").matches) byId("detail").scrollIntoView();
    };
    queue.append(row);
  }
  byId("detail").hidden = !selected;
  if (!selected) return;
  byId("ref").textContent = selected.id;
  byId("state").replaceChildren(chip(selected.status));
  byId("subject").textContent = selected.title;
  byId("meta").textContent = selected.area;
  byId("summary").textContent = selected.summary;
  form.hidden = selected.status !== "pending";
  reason.value = "";
  reason.setCustomValidity("");
  byId("decision").textContent = selected.reason ? "Reason: " + selected.reason : "";
}
function decide(status, note) {
  const id = selected.id;
  reports = reports.map((r) => (r === selected ? { ...r, status, reason: note } : r));
  selected = reports.find((r) => r.id === id);
  message.textContent = id + " " + status + " in this demo.";
  render();
}
form.onsubmit = (event) => {
  event.preventDefault();
  if (!reason.value.trim()) {
    reason.setCustomValidity("Enter a reason for rejection.");
    reason.reportValidity();
    return;
  }
  decide("rejected", reason.value.trim());
};
reason.oninput = () => reason.setCustomValidity("");
byId("verify").onclick = () => decide("verified");
function reset() {
  reports = samples.slice();
  selected = null;
  filter = "all";
  message.textContent = "";
  render();
}
byId("reset").onclick = reset;
reset();
