# Assessment architecture

- Keep question text, numeric option identifiers and section explanations in the shared question catalogue; validate restored selections against it so saved progress cannot reference removed options.
- Keep priority selection and guidance in the scoring helpers and year-end reporting dates in a pure UTC calendar helper; this keeps display order stable and dates testable without changing assessment scoring.
- Keep lead validation, fixed attribution and notification delivery in the submit-lead server function; the browser submits only after all 25 answers and generates result PDFs locally so delivery failures never block results.
- Detect wrapped button labels in the shared Button using rendered text lines and ResizeObserver; this keeps mobile corner styling consistent without changing labels or assessment behaviour.