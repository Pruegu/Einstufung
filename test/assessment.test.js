import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateAssessment, formatChf, inferDimensionScores } from '../app.js';

test('clamps nutzbare Erfahrung to the official 0-25 range', () => {
  const below = calculateAssessment({ experience: -4 });
  const above = calculateAssessment({ experience: 99 });
  assert.equal(below.usableExperience, 0);
  assert.equal(above.usableExperience, 25);
});

test('recognises leadership and strategic responsibility in job descriptions', () => {
  const scores = inferDimensionScores('Führt ein Team, verantwortet Budget, Strategie, Compliance und Verhandlungen mit Stakeholdern.', 8, 3);
  assert.ok(scores.leadership >= 6);
  assert.ok(scores.responsibility >= 5);
  assert.ok(scores.communication >= 3);
});

test('returns higher function level for complex strategic role than baseline', () => {
  const baseline = calculateAssessment({ description: 'Unterstützt einfache administrative Aufgaben nach Vorgaben.', experience: 2 });
  const senior = calculateAssessment({
    description: 'Verantwortet Strategie, Digitalisierung, Budget, Compliance, Risiko, Verhandlungen mit Stadtrat und Öffentlichkeit sowie komplexe Prozessentwicklung.',
    directReports: 20,
    experience: 12,
    orgImpact: 3,
    evidenceCount: 4
  });
  assert.ok(senior.level > baseline.level);
  assert.ok(senior.salaryEstimate > baseline.salaryEstimate);
  assert.equal(senior.completeness, 100);
});

test('builds nE sensitivity variants across the same salary band', () => {
  const assessment = calculateAssessment({
    description: 'Verantwortet Budget, Risiko und komplexe Analyse.',
    experience: 12,
    evidenceCount: 2
  });
  assert.deepEqual(assessment.variants.map((variant) => variant.label), ['0 nE', '12 nE', '25 nE']);
  assert.ok(assessment.variants[0].salary < assessment.variants[2].salary);
});

test('formats Swiss franc values for de-CH users', () => {
  assert.match(formatChf(57490), /CHF/);
  assert.match(formatChf(57490), /57/);
});
