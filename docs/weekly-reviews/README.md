# Weekly reviews

Every Monday, `.github/workflows/weekly-review.yml` collects the last week's funnel numbers and audit
submissions, then asks Claude to propose up to three copy changes following `.github/weekly-review.md`.
Each run opens a pull request with its changes and a dated review file in this folder. Nothing goes live
until you merge it.
