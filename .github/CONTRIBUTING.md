# Contributing

**The issue tracker is only for issue reporting or proposals/suggestions. If you
have a question, you can find us in our [Discord Server]**.

To contribute to this repository, feel free to create a new fork of the
repository and submit a pull request. We highly suggest [ESLint] to be installed
in your text editor or IDE of your choice to ensure builds from GitHub Actions
do not fail.

Use an up-to-date Node.js 24 LTS release, npm 11 or later, Git 2.32 or later,
and the Yarn version specified by the repository.

1. Fork, clone, and select the **main** branch.
2. Create a new branch in your fork.
3. Install dependencies with `yarn install --immutable` and make your changes.
4. Run `yarn build` to build, lint, and format the packages.
5. Run `yarn build:documentation` to build the docs and
   `yarn workspace documentation preview` to check them in your browser.
6. Commit your changes and push them.
7. Submit a Pull Request [here]!

[discord server]: https://join.skyra.pw
[here]: https://github.com/skyra-project/discord-components/pulls
[eslint]: https://eslint.org/
