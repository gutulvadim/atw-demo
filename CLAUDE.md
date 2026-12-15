# Ticket workflow

This project uses an agent-driven ticket workflow. Start it with `/ticket <issue url>`.
Template: https://github.com/gutulvadim/agentic-ticket-workflow

## Project settings

- **Base branch:** `main`
- **Checks** (run all of them, in this order, before every commit; every command must exit 0):
  ```bash
  npm test
  npm run check
  ```
- **QA handoff:** mention `@gutulvadim` and use the pull request's branch as the test link (this demo has no preview deployments).

## Never

- Never merge a pull request, mark it ready for review, or approve it.
- Never push to the base branch or any protected branch, and never force-push.
- Never close, reopen or move an issue to Done. Humans do that after QA.
- Never commit with a failing or skipped check. If a check cannot run, stop and say why.
- Never overwrite a PR description a human has edited.
- Never invent requirements. If the issue is unclear, ask in an issue comment and stop.

## Style

- Keep changes as small as the issue allows. No drive-by refactors.
- Add or update tests for the behavior you change.
- Commit messages: imperative mood, one line, reference the issue (`Fix price rounding in cart (#123)`).
- Plain JavaScript (CommonJS), no dependencies.
