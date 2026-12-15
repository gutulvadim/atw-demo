# atw-demo

A tiny shopping cart used to demo [agentic-ticket-workflow](https://github.com/gutulvadim/agentic-ticket-workflow), a Claude Code template that takes a GitHub issue to a draft pull request with checks, CI and a QA handoff.

The code has a few deliberate bugs and missing features, each filed as an [issue](../../issues). Pull requests here are opened by Claude Code running `/ticket <issue url>`, and reviewed and merged by a human.

## See it in action

See the [pull requests](../../pulls?q=is%3Apr) and the comments on the [issues](../../issues?q=is%3Aissue): each PR links its issue, lists the checks that ran, and the issue gets a QA handoff comment.

## Try it yourself

```bash
gh repo fork gutulvadim/atw-demo --clone && cd atw-demo
claude
> /ticket https://github.com/<you>/atw-demo/issues/<n>
```

## Run the checks

```bash
npm test
npm run check
```
