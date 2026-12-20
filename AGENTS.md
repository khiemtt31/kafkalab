# Repository Agent Rules

Every time you make changes in this repository, you MUST automatically complete the **Review → Test → Push** workflow below before finishing your response.

## Mandatory Post-Change Workflow

1. **Review**
   - Run `git status` and inspect `git diff` (and any newly created files).
   - Verify correctness, edge cases, clean code structure, accessibility, and that no unintended, temporary, or sensitive files (such as `.env*` or `.vercel/`) are included.
   - Fix any issues found before moving to testing.

2. **Test**
   - From `kafkalab/`, run and pass all checks after the final edit:
     - `npm run lint`
     - `npm run test`
     - `npm run build`
     - `npm run typecheck`
   - Do not push or report completion if any check fails.

3. **Push**
   - Stage all intended changes (`git add -A`), verify `git status` shows only expected files, commit with a concise descriptive message, and push to the remote branch (`git push`).
   - Report the commit hash and the exact checks run in your final response.
