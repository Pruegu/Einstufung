export const DIMENSIONS = [
  { id: 'knowledge', label: 'Fachwissen & Ausbildung', low: 'Grundkenntnisse', high: 'Spezial-/Expertenwissen', color: '#0f63ff' },
  { id: 'complexity', label: 'Aufgabenkomplexität', low: 'Standardisierte Aufgaben', high: 'Strategische, mehrdeutige Aufgaben', color: '#6c2bd9' },
  { id: 'autonomy', label: 'Handlungsspielraum', low: 'Klare Vorgaben', high: 'Hohe Entscheidungsfreiheit', color: '#00856f' },
  { id: 'responsibility', label: 'Wirkung & Verantwortung', low: 'Operative Einzelbeiträge', high: 'Stadtweite Wirkung / hohe Risiken', color: '#d35f00' },
  { id: 'leadership', label: 'Führung / Koordination', low: 'Keine Führung', high: 'Mehrere Teams / Linienführung', color: '#c9002b' },
  { id: 'communication', label: 'Kommunikation & Stakeholder', low: 'Interne Abstimmung', high: 'Politik, Öffentlichkeit, Verhandlungen', color: '#42526e' }
];

export const KEYWORD_RULES = [
  { dimension: 'knowledge', weight: 2, words: ['hochschule', 'master', 'bachelor', 'fachhochschule', 'juristisch', 'ingenieur', 'spezialist', 'expertin', 'experte', 'zertifizierung'] },
  { dimension: 'complexity', weight: 2, words: ['strategie', 'konzeption', 'transformation', 'digitalisierung', 'analyse', 'komplex', 'innovation', 'portfolio', 'prozessentwicklung'] },
  { dimension: 'autonomy', weight: 2, words: ['eigenverantwortlich', 'entscheidet', 'entscheidungsbefugnis', 'selbständig', 'mandat', 'verantwortet', 'freigabe'] },
  { dimension: 'responsibility', weight: 2, words: ['budget', 'risiko', 'compliance', 'sicherheit', 'gesamtverantwortung', 'qualität', 'finanzen', 'controlling', 'rechtskonform'] },
  { dimension: 'leadership', weight: 2, words: ['führt', 'führung', 'teamleitung', 'personelle führung', 'mitarbeitende', 'vorgesetzte', 'coaching', 'koordiniert'] },
  { dimension: 'communication', weight: 2, words: ['stadtrat', 'gemeinderat', 'öffentlichkeit', 'verhandlung', 'stakeholder', 'medien', 'beratung', 'workshop', 'präsentation'] }
];

export const FUNCTION_LEVELS = [
  { min: 0, max: 10, level: 1, label: 'Einfachere unterstützende Tätigkeiten' },
  { min: 11, max: 16, level: 2, label: 'Routinetätigkeiten mit Grundkenntnissen' },
  { min: 17, max: 22, level: 3, label: 'Fachaufgaben nach Vorgaben' },
  { min: 23, max: 28, level: 4, label: 'Selbständige Sachbearbeitung' },
  { min: 29, max: 34, level: 5, label: 'Erweiterte Fachaufgaben' },
  { min: 35, max: 40, level: 6, label: 'Anspruchsvolle Fachfunktion' },
  { min: 41, max: 46, level: 7, label: 'Spezialisierte Fachfunktion' },
  { min: 47, max: 52, level: 8, label: 'Komplexe Fach-/Projektfunktion' },
  { min: 53, max: 58, level: 9, label: 'Senior-Fachfunktion oder kleine Leitung' },
  { min: 59, max: 64, level: 10, label: 'Fachlead / Projektleitung mit Wirkung' },
  { min: 65, max: 70, level: 11, label: 'Höhere Fach- oder Führungsfunktion' },
  { min: 71, max: 76, level: 12, label: 'Bereichsnahe Verantwortung' },
  { min: 77, max: 82, level: 13, label: 'Hohe Fach-/Führungsverantwortung' },
  { min: 83, max: 88, level: 14, label: 'Strategische Funktion' },
  { min: 89, max: 94, level: 15, label: 'Sehr hohe strategische Verantwortung' },
  { min: 95, max: 100, level: 16, label: 'Direktionsnahe Schlüsselrolle' },
  { min: 101, max: 106, level: 17, label: 'Oberste Kader-/Expertenfunktion' },
  { min: 107, max: 120, level: 18, label: 'Höchste Funktionsverantwortung' }
];

export const SALARY_BANDS_2026 = [
  { level: 1, min: 57490, max: 65902 },
  { level: 2, min: 57490, max: 70583 },
  { level: 3, min: 57490, max: 77030 },
  { level: 4, min: 57490, max: 84472 },
  { level: 5, min: 59529, max: 92954 },
  { level: 6, min: 66669, max: 102235 },
  { level: 7, min: 74094, max: 112450 },
  { level: 8, min: 82255, max: 123695 },
  { level: 9, min: 91283, max: 136056 },
  { level: 10, min: 101287, max: 149644 },
  { level: 11, min: 112386, max: 164609 },
  { level: 12, min: 124703, max: 181070 },
  { level: 13, min: 138369, max: 199177 },
  { level: 14, min: 153531, max: 219095 },
  { level: 15, min: 170352, max: 241004 },
  { level: 16, min: 164821, max: 251810 },
  { level: 17, min: 179025, max: 257457 },
  { level: 18, min: 194102, max: 257457 }
];

const SOURCE_NOTES = [
  'SLS umfasst 18 Funktionsstufen und berücksichtigt nutzbare Erfahrung sowie Leistung.',
  'nutzbare Erfahrung ist als Wert von 0 bis 25 zu erfassen.',
  'Lohnskala 2026: gültig ab 1. April 2026; Mindestlohn Fr. 57’490, Lohnobergrenze Fr. 257’457.'
];

let latestAssessment = null;
let radarCanvas;

function clamp(value, min, max) {
  return Math.min(Math.max(Number.isFinite(value) ? value : min, min), max);
}

export function inferDimensionScores(description = '', directReports = 0, orgImpact = 1) {
  const text = description.toLocaleLowerCase('de-CH');
  const scores = Object.fromEntries(DIMENSIONS.map((dimension) => [dimension.id, 1]));

  for (const rule of KEYWORD_RULES) {
    const hits = rule.words.filter((word) => text.includes(word)).length;
    scores[rule.dimension] = clamp(scores[rule.dimension] + hits * rule.weight, 1, 10);
  }

  const reports = clamp(Number(directReports), 0, 500);
  if (reports >= 1) scores.leadership = Math.max(scores.leadership, 4);
  if (reports >= 5) scores.leadership = Math.max(scores.leadership, 6);
  if (reports >= 15) scores.leadership = Math.max(scores.leadership, 8);
  if (reports >= 40) scores.leadership = Math.max(scores.leadership, 10);

  const impact = clamp(Number(orgImpact), 1, 3);
  scores.responsibility = clamp(scores.responsibility + impact - 1, 1, 10);
  scores.communication = clamp(scores.communication + Math.max(impact - 2, 0), 1, 10);

  if (text.length > 700) scores.complexity = Math.max(scores.complexity, 4);
  if (text.length > 1400) scores.complexity = Math.max(scores.complexity, 6);

  return scores;
}

export function calculateAssessment({ description = '', directReports = 0, experience = 0, orgImpact = 1, manualScores = {}, evidenceCount = 0 } = {}) {
  const inferred = inferDimensionScores(description, directReports, orgImpact);
  const scores = Object.fromEntries(DIMENSIONS.map((dimension) => {
    const manual = Number(manualScores[dimension.id]);
    return [dimension.id, clamp(Number.isFinite(manual) && manual > 0 ? manual : inferred[dimension.id], 1, 10)];
  }));

  const weightedScore = Math.round(
    scores.knowledge * 1.15 +
    scores.complexity * 1.35 +
    scores.autonomy * 1.2 +
    scores.responsibility * 1.35 +
    scores.leadership * 1.05 +
    scores.communication * 0.9
  );

  const scoreWithScale = clamp(Math.round(weightedScore * 1.75), 0, 120);
  const level = FUNCTION_LEVELS.find((entry) => scoreWithScale >= entry.min && scoreWithScale <= entry.max) ?? FUNCTION_LEVELS[0];
  const usableExperience = clamp(Math.round(Number(experience)), 0, 25);
  const salaryBand = SALARY_BANDS_2026.find((entry) => entry.level === level.level);
  const salaryPosition = usableExperience / 25;
  const salaryEstimate = Math.round(salaryBand.min + (salaryBand.max - salaryBand.min) * salaryPosition);
  const bandLabel = salaryPosition < 0.34 ? 'tief' : salaryPosition < 0.67 ? 'mittel' : 'hoch';
  const completeness = clamp(Math.round(Number(evidenceCount) / 4 * 100), 0, 100);
  const confidence = calculateConfidence(description, scores, completeness);

  return {
    scores,
    weightedScore: scoreWithScale,
    level: level.level,
    levelLabel: level.label,
    usableExperience,
    salaryBand,
    salaryEstimate,
    bandLabel,
    confidence,
    completeness,
    variants: buildVariants(level.level, salaryBand),
    notes: buildNotes(scores, usableExperience, confidence, completeness),
    sourceNotes: SOURCE_NOTES
  };
}

function calculateConfidence(description, scores, completeness) {
  const filledDimensions = Object.values(scores).filter((score) => score > 1).length;
  const lengthBonus = description.trim().length > 350 ? 25 : description.trim().length > 120 ? 15 : 5;
  const evidenceBonus = Math.round(completeness * 0.16);
  return clamp(30 + filledDimensions * 5 + lengthBonus + evidenceBonus, 30, 96);
}

function buildVariants(level, salaryBand) {
  return [0, 12, 25].map((experience) => ({
    label: `${experience} nE`,
    level,
    salary: Math.round(salaryBand.min + (salaryBand.max - salaryBand.min) * (experience / 25))
  }));
}

function buildNotes(scores, experience, confidence, completeness) {
  const strongest = Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 2);
  const labels = Object.fromEntries(DIMENSIONS.map((dimension) => [dimension.id, dimension.label]));
  const notes = strongest.map(([id, score]) => `${labels[id]} ist mit ${score}/10 ein treibender Faktor.`);
  if (experience === 0) notes.push('nE 0 führt zur unteren Lage im Lohnband.');
  if (experience >= 20) notes.push('Hohe nE stützt eine Lage im oberen Bereich des Lohnbands.');
  if (completeness < 75) notes.push('Dokumentationsgrad erhöhen: Stellenbeschrieb, Organigramm, Vergleichswerte und PR/AB-PR-Prüfung ergänzen.');
  if (confidence < 65) notes.push('Bitte Stellenbeschrieb präzisieren: Entscheidkompetenzen, Budget, Führung und Fachanforderungen fehlen teilweise.');
  return notes;
}

export function formatChf(value) {
  return new Intl.NumberFormat('de-CH', { style: 'currency', currency: 'CHF', maximumFractionDigits: 0 }).format(value);
}

function renderDimensionControls() {
  const container = document.querySelector('#dimensionControls');
  if (!container) return;
  container.innerHTML = DIMENSIONS.map((dimension) => `
    <label class="range-label" for="${dimension.id}">
      <span><strong>${dimension.label}</strong><small>${dimension.low} ↔ ${dimension.high}</small></span>
      <output id="${dimension.id}Value">Auto</output>
      <input id="${dimension.id}" name="${dimension.id}" type="range" min="0" max="10" value="0" style="--dimension-color: ${dimension.color}" />
    </label>
  `).join('');

  container.querySelectorAll('input[type="range"]').forEach((input) => {
    input.addEventListener('input', () => {
      const output = document.querySelector(`#${input.id}Value`);
      output.textContent = input.value === '0' ? 'Auto' : input.value;
      runLiveAssessment();
    });
  });
}

function renderResult(assessment) {
  const result = document.querySelector('#result');
  const scoreRows = DIMENSIONS.map((dimension) => `
    <li>
      <span>${dimension.label}</span>
      <div class="score-bar"><i style="width: ${assessment.scores[dimension.id] * 10}%; background: ${dimension.color}"></i></div>
      <strong>${assessment.scores[dimension.id]}/10</strong>
    </li>
  `).join('');
  const variants = assessment.variants.map((variant) => `
    <article>
      <span>${variant.label}</span>
      <strong>${formatChf(variant.salary)}</strong>
      <small>FS ${variant.level}</small>
    </article>
  `).join('');

  result.className = 'result dashboard';
  result.innerHTML = `
    <section class="kpi-grid">
      <article class="kpi level-card">
        <span>Funktionsstufe</span>
        <strong>${assessment.level}</strong>
        <small>${assessment.levelLabel}</small>
      </article>
      <article class="kpi">
        <span>Richtwert Jahreslohn 100%</span>
        <strong>${formatChf(assessment.salaryEstimate)}</strong>
        <small>${formatChf(assessment.salaryBand.min)} – ${formatChf(assessment.salaryBand.max)} · Lage ${assessment.bandLabel}</small>
      </article>
      <article class="kpi">
        <span>Konfidenz</span>
        <strong>${assessment.confidence}%</strong>
        <small>Dokumentation ${assessment.completeness}% · Score ${assessment.weightedScore}/120</small>
      </article>
    </section>

    <section class="insight-grid">
      <article class="panel chart-card">
        <div class="card-heading"><h3>Profil-Radar</h3><span>Live</span></div>
        <canvas id="radarCanvas" width="420" height="300" aria-label="Radar Chart der Bewertungsdimensionen"></canvas>
      </article>
      <article class="panel">
        <div class="card-heading"><h3>Dimensionen</h3><span>${assessment.usableExperience} nE</span></div>
        <ul class="score-list">${scoreRows}</ul>
      </article>
    </section>

    <section class="panel">
      <div class="card-heading"><h3>Sensitivität nE</h3><span>Lohnband</span></div>
      <div class="variant-grid">${variants}</div>
    </section>

    <section class="panel notes-card">
      <div class="card-heading"><h3>Begründung / Prüfhinweise</h3><span>HR Review</span></div>
      <ul class="notes">${assessment.notes.map((note) => `<li>${note}</li>`).join('')}</ul>
      <details>
        <summary>Datenstand und Rechtsgrundlagen</summary>
        <ul>${assessment.sourceNotes.map((note) => `<li>${note}</li>`).join('')}</ul>
      </details>
    </section>
  `;

  radarCanvas = document.querySelector('#radarCanvas');
  drawRadar(assessment.scores);
}

function drawRadar(scores) {
  if (!radarCanvas) return;
  const context = radarCanvas.getContext('2d');
  const width = radarCanvas.width;
  const height = radarCanvas.height;
  const centerX = width / 2;
  const centerY = height / 2 + 8;
  const radius = Math.min(width, height) * 0.33;
  context.clearRect(0, 0, width, height);
  context.font = '12px Arial';
  context.lineWidth = 1;

  for (let ring = 1; ring <= 5; ring += 1) {
    drawPolygon(context, centerX, centerY, radius * ring / 5, 'rgba(17,17,17,0.12)', false);
  }

  const points = DIMENSIONS.map((dimension, index) => {
    const angle = -Math.PI / 2 + index * (Math.PI * 2 / DIMENSIONS.length);
    const pointRadius = radius * scores[dimension.id] / 10;
    const x = centerX + Math.cos(angle) * pointRadius;
    const y = centerY + Math.sin(angle) * pointRadius;
    const labelX = centerX + Math.cos(angle) * (radius + 36);
    const labelY = centerY + Math.sin(angle) * (radius + 28);
    context.beginPath();
    context.moveTo(centerX, centerY);
    context.lineTo(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius);
    context.strokeStyle = 'rgba(17,17,17,0.12)';
    context.stroke();
    context.fillStyle = '#111';
    context.textAlign = labelX < centerX - 10 ? 'right' : labelX > centerX + 10 ? 'left' : 'center';
    context.fillText(dimension.label.split(' ')[0], labelX, labelY);
    return [x, y];
  });

  context.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  context.closePath();
  context.fillStyle = 'rgba(15, 99, 255, 0.20)';
  context.strokeStyle = '#0f63ff';
  context.lineWidth = 3;
  context.fill();
  context.stroke();
}

function drawPolygon(context, centerX, centerY, radius, strokeStyle, fill) {
  context.beginPath();
  for (let index = 0; index < DIMENSIONS.length; index += 1) {
    const angle = -Math.PI / 2 + index * (Math.PI * 2 / DIMENSIONS.length);
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.closePath();
  context.strokeStyle = strokeStyle;
  context.stroke();
  if (fill) context.fill();
}

function collectManualScores(form) {
  return Object.fromEntries(DIMENSIONS.map((dimension) => [dimension.id, Number(form.elements[dimension.id].value)]));
}

function getEvidenceCount(form) {
  return [...form.querySelectorAll('input[name="evidence"]')].filter((checkbox) => checkbox.checked).length;
}

function updateCompleteness(form) {
  const completeness = Math.round(getEvidenceCount(form) / 4 * 100);
  const badge = document.querySelector('#completenessBadge');
  if (badge) badge.textContent = `${completeness}%`;
  return completeness;
}

function runLiveAssessment() {
  const form = document.querySelector('#assessmentForm');
  if (!form) return;
  updateExperienceOutput();
  updateCompleteness(form);
  const hasInput = form.elements.description.value.trim().length > 0 || form.elements.jobTitle.value.trim().length > 0;
  if (!hasInput) {
    updateHero(null);
    return;
  }

  latestAssessment = calculateAssessment({
    description: form.elements.description.value,
    directReports: Number(form.elements.directReports.value),
    experience: Number(form.elements.experience.value),
    orgImpact: Number(form.elements.orgImpact.value),
    manualScores: collectManualScores(form),
    evidenceCount: getEvidenceCount(form)
  });
  renderResult(latestAssessment);
  updateHero(latestAssessment);
  const copyButton = document.querySelector('#copyResult');
  if (copyButton) copyButton.disabled = false;
}

function updateExperienceOutput() {
  const input = document.querySelector('#experience');
  const output = document.querySelector('#experienceOutput');
  if (input && output) output.textContent = `${input.value} nE`;
}

function updateHero(assessment) {
  const level = document.querySelector('#heroLevel');
  const summary = document.querySelector('#heroSummary');
  const meter = document.querySelector('#heroMeter');
  if (!level || !summary || !meter) return;
  if (!assessment) {
    level.textContent = '–';
    summary.textContent = 'Noch keine Stelle analysiert.';
    meter.style.width = '0%';
    return;
  }
  level.textContent = assessment.level;
  summary.textContent = `${assessment.levelLabel} · ${formatChf(assessment.salaryEstimate)} · Konfidenz ${assessment.confidence}%`;
  meter.style.width = `${assessment.confidence}%`;
}

function loadExample() {
  document.querySelector('#jobTitle').value = 'Projektleiterin Digitalisierung';
  document.querySelector('#description').value = 'Verantwortet eigenverantwortlich die Konzeption und Umsetzung komplexer Digitalisierungsprojekte. Analysiert Prozesse, führt Workshops mit Stakeholdern, koordiniert externe Lieferanten und präsentiert Entscheidungsgrundlagen für Geschäftsleitung und Stadtrat. Stellt Qualität, Compliance, Budget-Controlling und Risiko-Management sicher. Hochschulabschluss oder gleichwertige Fachausbildung sowie mehrjährige Erfahrung in Projektleitung erforderlich.';
  document.querySelector('#experience').value = 12;
  document.querySelector('#directReports').value = 0;
  document.querySelector('#orgImpact').value = 3;
  document.querySelectorAll('input[name="evidence"]').forEach((checkbox) => { checkbox.checked = true; });
  updateExperienceOutput();
  runLiveAssessment();
}

function initTabs() {
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((button) => button.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((panel) => panel.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`#${tab.dataset.tab}`).classList.add('active');
      if (latestAssessment) drawRadar(latestAssessment.scores);
    });
  });
}

function init() {
  renderDimensionControls();
  initTabs();
  updateExperienceOutput();
  const form = document.querySelector('#assessmentForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runLiveAssessment();
  });

  form.addEventListener('input', runLiveAssessment);
  form.addEventListener('change', runLiveAssessment);

  form.addEventListener('reset', () => {
    setTimeout(() => {
      document.querySelectorAll('output[id$="Value"]').forEach((output) => { output.textContent = 'Auto'; });
      latestAssessment = null;
      updateExperienceOutput();
      updateCompleteness(form);
      updateHero(null);
      const result = document.querySelector('#result');
      result.className = 'result empty';
      result.innerHTML = '<div class="empty-state"><span>↯</span><h2>Bereit für die erste Einstufung</h2><p>Tippe einen Stellenbeschrieb ein oder lade das Demo-Beispiel. Die Auswertung aktualisiert sich live.</p></div>';
      const copyButton = document.querySelector('#copyResult');
      if (copyButton) copyButton.disabled = true;
    });
  });

  document.querySelector('#exampleButton').addEventListener('click', loadExample);
  document.querySelector('#heroExample').addEventListener('click', loadExample);
  document.querySelector('#copyResult').addEventListener('click', async () => {
    if (!latestAssessment) return;
    const text = `Einstufungsvorschlag: FS ${latestAssessment.level}, ${latestAssessment.levelLabel}; nE ${latestAssessment.usableExperience}/25; Lohnband-Lage ${latestAssessment.bandLabel}; Richtwert ${formatChf(latestAssessment.salaryEstimate)}; Konfidenz ${latestAssessment.confidence}%.`;
    await navigator.clipboard.writeText(text);
  });
}

if (typeof document !== 'undefined') {
  init();
}
