# Assessment architecture

- Keep question text, numeric option identifiers, section explanations and question-set migration in the shared question catalogue; persist the question-set version and selectively clear revised answers on version mismatch so retained progress remains valid.
- Keep priority selection and guidance in the scoring helpers and year-end reporting dates in a pure UTC calendar helper; this keeps display order stable and dates testable without changing assessment scoring.
- Keep lead validation, fixed attribution and notification delivery in the submit-lead server function; the browser submits only after all 25 answers and generates result PDFs locally so delivery failures never block results.
- Detect wrapped button labels in the shared Button using rendered text lines and ResizeObserver; this keeps mobile corner styling consistent without changing labels or assessment behaviour.