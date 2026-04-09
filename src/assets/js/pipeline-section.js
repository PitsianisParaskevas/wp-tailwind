import { pipelinePrograms } from "./pipeline-data.js";

function getProgressWidth(value) {
  if (value === 1) return "33.333%";
  if (value === 2) return "66.666%";
  if (value === 3) return "100%";
  return "0%";
}

function getCategoryClass(category) {
  return category === "Oncology"
    ? "pipeline-pill pipeline-pill--category-oncology"
    : "pipeline-pill pipeline-pill--category-others";
}

function createProgressSegment(value, label) {
  return `
    <div
      class="pipeline-progress-segment"
      aria-label="${label}: ${value}/3 progress"
    >
      <div
        class="pipeline-progress-fill"
        style="width: ${getProgressWidth(value)}"
      ></div>
    </div>
  `;
}

function createMobileStageLabels() {
  return `
    <div class="pipeline-mobile-stage-labels">
      <div class="pipeline-stage-label">Discovery</div>
      <div class="pipeline-stage-label">Lead Selection</div>
      <div class="pipeline-stage-label">IND</div>
      <div class="pipeline-stage-label">Phase 1</div>
    </div>
  `;
}

function createRow(program) {
  return `
    <article class="pipeline-row">
      <div>
        <div class="flex flex-wrap items-center gap-2 mb-3">
          <span class="${getCategoryClass(program.category)}">
            ${program.category}
          </span>

          <span class="pipeline-pill pipeline-pill--stage">
            ${program.currentStage}
          </span>
        </div>

        <h3 class="mb-2 text-2xl font-semibold tracking-tight text-slate-900">
          ${program.target}
        </h3>

        <div class="pipeline-meta">
          <p>
            <span class="font-semibold text-slate-800">Indication:</span>
            ${program.indication}
          </p>
          <p>
            <span class="font-semibold text-slate-800">Candidate:</span>
            ${program.candidateAntibody ?? "—"}
          </p>
        </div>

        ${
          program.partneringStatus
            ? `
          <p class="pipeline-partnering">
            <span class="font-semibold text-slate-800">Partnering:</span>
            ${program.partneringStatus}
          </p>
        `
            : ""
        }
      </div>

      <div>
        ${createMobileStageLabels()}

        <div class="pipeline-progress">
          ${createProgressSegment(program.discoveryProgress, "Discovery")}
          ${createProgressSegment(program.leadSelectionProgress, "Lead Selection")}
          ${createProgressSegment(program.indEnablingStudiesProgress, "IND Enabling Studies")}
          ${createProgressSegment(program.phase1Progress, "Phase 1")}
        </div>
      </div>
    </article>
  `;
}

function renderPipelineSection() {
  const container = document.getElementById("pipelineList");
  if (!container) return;

  container.innerHTML = pipelinePrograms.map(createRow).join("");
}

document.addEventListener("DOMContentLoaded", renderPipelineSection);
