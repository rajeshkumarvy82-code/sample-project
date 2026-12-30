# Product Requirements

The platform saves each Product Requirement (PR) here, in its own folder:

```
PR-001/
  inputs/       original emails, transcripts and documents
  artifacts/    requirement documents for the client to approve
  plan/         plan.md and its later versions
```

## Rules

- Files in `inputs/` are never changed or deleted.
- A new version is added as a new file. Older versions are kept.
- A request outside the approved requirement gets its own folder and its own approval.

The platform creates these folders. Please do not add them by hand.
