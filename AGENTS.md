# Assessment architecture

- Keep question text, numeric option identifiers, section explanations and question-set migration in the shared question catalogue; persist the question-set version and selectively clear revised answers on version mismatch so retained progress remains valid.
- Keep priority selection and guidance in the scoring helpers and year-end reporting dates in a pure UTC calendar helper; this keeps display order stable and dates testable without changing assessment scoring.
- Keep lead validation, fixed attribution and notification delivery in the submit-lead server function; submit only from the valid post-assessment details form, claim the local one-time flag before delivery, and generate PDFs locally so delivery failures never block results.
- Use shared profile validation and answer-first destination helpers for guards and resume; the score preview gates full results without requesting details before questions.
- Detect wrapped button labels in the shared Button using rendered text lines and ResizeObserver; this keeps mobile corner styling consistent without changing labels or assessment behaviour.
- Use the same landing primary action label and handler in the hero and evidence band so returning visitors see consistent resume behaviour.
- Keep mobile page wrappers at 16px horizontal padding and remove nested container padding below 640px to avoid doubled margins without changing desktop spacing.
