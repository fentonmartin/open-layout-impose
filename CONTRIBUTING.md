# Contributing

Thank you for helping improve this project. Contributions of all sizes are welcome: bug reports, documentation, tests, and code.

## Ground rules

- **English only** in code, comments, docs, and UI text.
- **No runtime dependencies and no build step.** The project is plain HTML, CSS, and JavaScript. Do not add a bundler or a framework.
- **No network calls** from the tool, and no analytics or tracking. Third-party scripts must not be loaded from a CDN.
- **Tests must pass** before you open a pull request.

## Getting started

```
git clone https://github.com/fentonmartin/open-layout-impose.git
cd open-layout-impose
npm test
npm run serve   # then open http://localhost:8080
```

## Workflow

1. Open an issue first for larger changes, so the approach can be agreed.
2. Create a branch from `master`.
3. Make the change and add or update tests.
4. Run `npm test`, and check the page in a browser: console clean, controls working.
5. Open a pull request. Describe what changed and why.

## Commit messages

Use short, imperative English messages, for example `fix: keep offset when switching sheet size`. Prefixes: `feat`, `fix`, `docs`, `test`, `chore`, `ci`, `style`.

## Reporting security issues

Do not open a public issue for a security problem. See [SECURITY.md](SECURITY.md).

## License

By contributing, you agree that your contribution is licensed under the MIT License.
