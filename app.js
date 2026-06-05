export const DIMENSIONS = [
  { id: 'knowledge', label: 'Fachwissen & Ausbildung', low: 'Grundkenntnisse', high: 'Spezial-/Expertenwissen' },
  { id: 'complexity', label: 'Aufgabenkomplexität', low: 'Standardisierte Aufgaben', high: 'Strategische, mehrdeutige Aufgaben' },
  { id: 'autonomy', label: 'Handlungsspielraum', low: 'Klare Vorgaben', high: 'Hohe Entscheidungsfreiheit' },
  { id: 'responsibility', label: 'Wirkung & Verantwortung', low: 'Operative Einzelbeiträge', high: 'Stadtweite Wirkung / hohe Risiken' },
  { id: 'leadership', label: 'Führung / Koordination', low: 'Keine Führung', high: 'Mehrere Teams / Linienführung' },
  { id: 'communication', label: 'Kommunikation & Stakeholder', low: 'Interne Abstimmung', high: 'Politik, Öffentlichkeit, Verhandlungen' }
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

function clamp(value, min, max) {
  return Math.min(Math.max(Number.isFinite(value) ? value : min, min), max);
}

export function inferDimensionScores(description = '', directReports = 0) {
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

  if (text.length > 700) scores.complexity = Math.max(scores.complexity, 4);
  if (text.length > 1400) scores.complexity = Math.max(scores.complexity, 6);

  return scores;
}

export function calculateAssessment({ description = '', directReports = 0, experience = 0, manualScores = {} } = {}) {
  const inferred = inferDimensionScores(description, directReports);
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

  const confidence = calculateConfidence(description, scores);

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
    notes: buildNotes(scores, usableExperience, confidence),
    sourceNotes: SOURCE_NOTES
  };
}

function calculateConfidence(description, scores) {
  const filledDimensions = Object.values(scores).filter((score) => score > 1).length;
  const lengthBonus = description.trim().length > 350 ? 25 : description.trim().length > 120 ? 15 : 5;
  return clamp(35 + filledDimensions * 6 + lengthBonus, 30, 92);
}

function buildNotes(scores, experience, confidence) {
  const strongest = Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 2);
  const labels = Object.fromEntries(DIMENSIONS.map((dimension) => [dimension.id, dimension.label]));
  const notes = strongest.map(([id, score]) => `${labels[id]} ist mit ${score}/10 ein treibender Faktor.`);
  if (experience === 0) notes.push('nE 0 führt zur unteren Lage im Lohnband.');
  if (experience >= 20) notes.push('Hohe nE stützt eine Lage im oberen Bereich des Lohnbands.');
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
      <input id="${dimension.id}" name="${dimension.id}" type="range" min="0" max="10" value="0" />
    </label>
  `).join('');

  container.querySelectorAll('input[type="range"]').forEach((input) => {
    input.addEventListener('input', () => {
      const output = document.querySelector(`#${input.id}Value`);
      output.textContent = input.value === '0' ? 'Auto' : input.value;
    });
  });
}

function renderResult(assessment) {
  const result = document.querySelector('#result');
  const scoreRows = DIMENSIONS.map((dimension) => `
    <li><span>${dimension.label}</span><strong>${assessment.scores[dimension.id]}/10</strong></li>
  `).join('');
  result.className = 'result';
  result.innerHTML = `
    <div class="result-hero">
      <span class="level">FS ${assessment.level}</span>
      <div>
        <h3>${assessment.levelLabel}</h3>
        <p>Konfidenz: ${assessment.confidence}% · Score: ${assessment.weightedScore}/120</p>
      </div>
    </div>
    <div class="salary">
      <span>Richtwert Jahreslohn 100%</span>
      <strong>${formatChf(assessment.salaryEstimate)}</strong>
      <small>Lohnband FS ${assessment.level}: ${formatChf(assessment.salaryBand.min)} – ${formatChf(assessment.salaryBand.max)} · Lage ${assessment.bandLabel} · nE ${assessment.usableExperience}/25</small>
    </div>
    <h4>Bewertungsdimensionen</h4>
    <ul class="score-list">${scoreRows}</ul>
    <h4>Begründung / Prüfhinweise</h4>
    <ul class="notes">${assessment.notes.map((note) => `<li>${note}</li>`).join('')}</ul>
    <details>
      <summary>Datenstand und Rechtsgrundlagen</summary>
      <ul>${assessment.sourceNotes.map((note) => `<li>${note}</li>`).join('')}</ul>
    </details>
    <button type="button" class="secondary" id="copyResult">Resultat kopieren</button>
  `;

  document.querySelector('#copyResult').addEventListener('click', async () => {
    const text = `Einstufungsvorschlag: FS ${assessment.level}, ${assessment.levelLabel}; nE ${assessment.usableExperience}/25; Lohnband-Lage ${assessment.bandLabel}; Richtwert ${formatChf(assessment.salaryEstimate)}.`;
    await navigator.clipboard.writeText(text);
  });
}

function collectManualScores(form) {
  return Object.fromEntries(DIMENSIONS.map((dimension) => [dimension.id, Number(form.elements[dimension.id].value)]));
}

function loadExample() {
  document.querySelector('#jobTitle').value = 'Projektleiterin Digitalisierung';
  document.querySelector('#description').value = 'Verantwortet eigenverantwortlich die Konzeption und Umsetzung komplexer Digitalisierungsprojekte. Analysiert Prozesse, führt Workshops mit Stakeholdern, koordiniert externe Lieferanten und präsentiert Entscheidungsgrundlagen für Geschäftsleitung und Stadtrat. Stellt Qualität, Compliance, Budget-Controlling und Risiko-Management sicher. Hochschulabschluss oder gleichwertige Fachausbildung sowie mehrjährige Erfahrung in Projektleitung erforderlich.';
  document.querySelector('#experience').value = 12;
  document.querySelector('#directReports').value = 0;
}

function init() {
  renderDimensionControls();
  const form = document.querySelector('#assessmentForm');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const assessment = calculateAssessment({
      description: form.elements.description.value,
      directReports: Number(form.elements.directReports.value),
      experience: Number(form.elements.experience.value),
      manualScores: collectManualScores(form)
    });
    renderResult(assessment);
  });

  form.addEventListener('reset', () => {
    setTimeout(() => {
      document.querySelectorAll('output').forEach((output) => { output.textContent = 'Auto'; });
      const result = document.querySelector('#result');
      result.className = 'result empty';
      result.innerHTML = '<p>Fülle die Eingabe aus und starte die Berechnung.</p>';
    });
  });

  document.querySelector('#exampleButton').addEventListener('click', () => {
    loadExample();
    form.requestSubmit();
  });
}

if (typeof document !== 'undefined') {
  init();
}
