# Doughgesh development

## Impeccable review for first-party UI

Use the installed $impeccable skill for changes to this project's own interface. Read PRODUCT.md and DESIGN.md first. Keep the existing visual identity unless the brief requests a redesign.

1. Review the interaction being changed. Check the baseline before editing and preserve behavior outside the brief.
2. Run `impeccable detect --json index.html` before and after UI edits when the local CLI is available. Use an isolated copy with external stylesheet links removed if vendor styles are added. Review findings against the rendered page. Never automatically apply fixes or suppress rules to improve a score.
3. Verify the affected flow at 390 × 844 and 1280 × 800, plus 320 px for overflow. Check keyboard focus, touch targets, zoom, realistic content and error states. Use a disposable local preview with example data. Recheck at the same widths after fixes.
4. Report the checks actually run, regressions and any remaining limitations. If the tool is unavailable, review manually and identify the skipped checks. Use Impeccable critique and audit for substantial UI changes.

Limit this workflow to first-party source. Exclude dependencies, external projects, vendored or generated assets, personal data, backups and live accounts. Do not install hooks, upload data, edit third-party code or change deployment settings as part of review.

Check the recipe math and fermentation timeline separately. Keep deployment on the existing path. Do not change recipes to resolve layout findings.
