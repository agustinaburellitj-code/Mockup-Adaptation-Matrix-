const adaptations = [
  {
    platform: "Instagram Feed 1:1",
    size: "1080x1080",
    formatClass: "format-square",
    formatLabel: "1:1",
    fileName: "GLOWLAB_HYDRATION_SERUM_FEED_1080x1080_V01",
    version: "V01",
    status: "Ready for Review",
    qaNotes:
      "Square crop keeps the serum bottle centered. Final review should confirm spacing before export.",
    checklist: {
      "Size checked": true,
      "Crop reviewed": true,
      "Safe area checked": true,
      "Naming follows convention": true,
      "Export ready": false,
    },
  },
  {
    platform: "Instagram Story 9:16",
    size: "1080x1920",
    formatClass: "format-story",
    formatLabel: "9:16",
    fileName: "GLOWLAB_HYDRATION_SERUM_STORY_1080x1920_V01",
    version: "V01",
    status: "In Review",
    qaNotes:
      "Top and bottom safe areas are reserved for interface overlays. Product scale should be reviewed before final export.",
    checklist: {
      "Size checked": true,
      "Crop reviewed": true,
      "Safe area checked": true,
      "Naming follows convention": true,
      "Export ready": false,
    },
  },
  {
    platform: "Web Banner",
    size: "1920x600",
    formatClass: "format-banner",
    formatLabel: "16:5",
    fileName: "GLOWLAB_HYDRATION_SERUM_WEBBANNER_1920x600_V01",
    version: "V01",
    status: "Needs Fixes",
    qaNotes:
      "Wide crop feels tight near the product edge. Add more breathing room before the next review pass.",
    checklist: {
      "Size checked": true,
      "Crop reviewed": false,
      "Safe area checked": true,
      "Naming follows convention": true,
      "Export ready": false,
    },
  },
  {
    platform: "Marketplace Image",
    size: "1200x1200",
    formatClass: "format-square",
    formatLabel: "1:1",
    fileName: "GLOWLAB_HYDRATION_SERUM_MARKETPLACE_1200x1200_V03",
    version: "V03",
    status: "Ready for Delivery",
    qaNotes:
      "Final square export is consistent with the campaign master and ready for handoff.",
    checklist: {
      "Size checked": true,
      "Crop reviewed": true,
      "Safe area checked": true,
      "Naming follows convention": true,
      "Export ready": true,
    },
  },
  {
    platform: "Email Header",
    size: "1200x500",
    formatClass: "format-email",
    formatLabel: "12:5",
    fileName: "GLOWLAB_HYDRATION_SERUM_EMAILHEADER_1200x500_V01",
    version: "V01",
    status: "Draft",
    qaNotes:
      "Initial header crop is set. It still needs a spacing check against the final email layout.",
    checklist: {
      "Size checked": true,
      "Crop reviewed": false,
      "Safe area checked": false,
      "Naming follows convention": true,
      "Export ready": false,
    },
  },
  {
    platform: "Thumbnail",
    size: "600x600",
    formatClass: "format-square",
    formatLabel: "1:1",
    fileName: "GLOWLAB_HYDRATION_SERUM_THUMBNAIL_600x600_V02",
    version: "V02",
    status: "Ready for Delivery",
    qaNotes:
      "Small preview remains clear at thumbnail scale and matches the naming convention.",
    checklist: {
      "Size checked": true,
      "Crop reviewed": true,
      "Safe area checked": true,
      "Naming follows convention": true,
      "Export ready": true,
    },
  },
];

const grid = document.querySelector("#matrixGrid");
const statusFilter = document.querySelector("#statusFilter");
const qaToggle = document.querySelector("#qaToggle");
const resultCount = document.querySelector("#resultCount");

let showQaNotes = true;

function getStatusClass(status) {
  return `status-${status.toLowerCase().replaceAll(" ", "-")}`;
}

function renderChecklist(checklist, cardIndex) {
  return Object.entries(checklist)
    .map(([label, checked], itemIndex) => {
      const inputId = `check-${cardIndex}-${itemIndex}`;

      return `
        <li>
          <input
            id="${inputId}"
            type="checkbox"
            ${checked ? "checked" : ""}
            disabled
          />
          <label for="${inputId}">${label}</label>
        </li>
      `;
    })
    .join("");
}

function renderCards() {
  const selectedStatus = statusFilter.value;
  const visibleCards =
    selectedStatus === "all"
      ? adaptations
      : adaptations.filter((item) => item.status === selectedStatus);

  grid.innerHTML = visibleCards
    .map((item, index) => {
      return `
        <article class="adaptation-card">
          <div class="card-preview" aria-hidden="true">
            <span class="format-frame ${item.formatClass}">${item.formatLabel}</span>
          </div>
          <div class="card-body">
            <div class="card-topline">
              <h2 class="platform-name">${item.platform}</h2>
              <span class="status-pill ${getStatusClass(item.status)}">${item.status}</span>
            </div>

            <div class="meta-grid">
              <div class="meta-row">
                <span class="meta-label">Platform</span>
                <span class="meta-value">${item.platform}</span>
              </div>
              <div class="meta-row">
                <span class="meta-label">Size</span>
                <span class="meta-value">${item.size}</span>
              </div>
              <div class="meta-row">
                <span class="meta-label">File name</span>
                <span class="meta-value file-name">${item.fileName}</span>
              </div>
              <div class="meta-row">
                <span class="meta-label">Version</span>
                <span class="meta-value">${item.version}</span>
              </div>
            </div>

            <p class="qa-notes ${showQaNotes ? "" : "is-hidden"}">
              <strong>QA notes:</strong> ${item.qaNotes}
            </p>

            <ul class="checklist">
              ${renderChecklist(item.checklist, index)}
            </ul>
          </div>
        </article>
      `;
    })
    .join("");

  const noun = visibleCards.length === 1 ? "adaptation" : "adaptations";
  resultCount.textContent = `${visibleCards.length} ${noun}`;
}

statusFilter.addEventListener("change", renderCards);

qaToggle.addEventListener("click", () => {
  showQaNotes = !showQaNotes;
  qaToggle.textContent = showQaNotes ? "Hide QA Notes" : "Show QA Notes";
  renderCards();
});

renderCards();
