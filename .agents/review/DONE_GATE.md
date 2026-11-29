# Done gate

This gate applies after every implementation handoff.

For the authorized `/learn` foundation implementation, use current relevant tests, typecheck, lint, build and fresh review; scope manual checks to foundation routes/navigation/preference and leave later full-workspace teaching/Practice checks pending. The earlier documentation-only design recorded runtime gates as NOT RUN and does not certify this slice. The historical theme/dialog-removal exception does not prohibit tests for new work. Do not infer current test/browser PASS from previous milestone evidence or restore the removed `/customize` route or INSPECT STEP dialog.

## Required evidence

- [ ] affected user stories and acceptance criteria identified;
- [ ] documentation updated when behavior changed;
- [ ] implementation stays within ownership;
- [ ] core engine remains framework-independent;
- [ ] tests cover changed behavior and invariants;
- [ ] lint passes;
- [ ] tests pass;
- [ ] production build passes;
- [ ] diff has been inspected;
- [ ] educational simplifications are documented;
- [ ] fresh review has zero P0/P1 findings;
- [ ] remaining manual checks are listed.

## Status rule

One unchecked required item means `IN_PROGRESS` or `BLOCKED`. All checked items mean `READY_FOR_MANUAL_TEST`; `COMPLETE` additionally requires the manual checklist to pass.
