# Einstufungsassistent Stadt Zürich

Browserbasierter Prototyp für eine nachvollziehbare Einstufung eines Mitarbeitenden anhand eines Stellenbeschriebs und der nutzbaren Erfahrung.

## Funktionen

- Freitextanalyse des Stellenbeschriebs mit Schlüsselwortregeln.
- Manuelle Bewertung von sechs Dimensionen: Fachwissen, Komplexität, Handlungsspielraum, Verantwortung, Führung und Kommunikation.
- Eingabe der nutzbaren Erfahrung im offiziellen Bereich von 0 bis 25.
- Vorschlag für Funktionsstufe 1 bis 18 inklusive Lohnband-Lage und Richtwert.
- Quellenbereich mit Links zu Personalrecht, AB PR und SLS-Lohnskala der Stadt Zürich.
- Visuelle Gestaltung angelehnt an das digitale Erscheinungsbild der Stadt Zürich: klare Typografie, viel Weissraum, Schwarz/Weiss und blauer Akzent.

## Datenstand

Die Anwendung ist als Entscheidungsunterstützung gebaut. Rechtlich verbindlich sind weiterhin die offiziellen Dokumente der Stadt Zürich. Die Lohnband-Daten sind im Code als wartbare Tabelle `SALARY_BANDS_2026` hinterlegt und sollten bei neuen Stadtratsbeschlüssen bzw. einer neuen SLS-Lohnskala aktualisiert werden.

## Lokal starten

```bash
npm start
```

Danach `http://localhost:4173` im Browser öffnen.

## Tests

```bash
npm test
```
