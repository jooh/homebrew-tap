# Homebrew devcontainer-rs

This tap publishes the Homebrew formula for the native Rust `devcontainer` CLI from
[`jooh/devcontainer-rs`](https://github.com/jooh/devcontainer-rs).

## Install

```bash
brew install jooh/tap/devcontainer-rs
devcontainer --version
```

Homebrew maps this repository, `jooh/homebrew-tap`, to the tap
shorthand `jooh/tap`.

## Formula updates

The tap owns its formula publishing workflow. A scheduled/manual GitHub Actions
workflow reads the latest public `jooh/devcontainer-rs` release, renders
`Formula/devcontainer-rs.rb`, and commits changes back to this repository with
this repository's short-lived `GITHUB_TOKEN`.

No personal access token, GitHub App private key, or cross-repository write
secret is required.

GitHub automatically disables scheduled workflows in inactive public repositories
after 60 days. If the formula is unchanged and the last commit is at least 30
days old, the updater pushes an empty keepalive commit. Normal release updates
reset the inactivity interval, and otherwise the updater makes no commits.

If the workflow is disabled, enable it in the Actions tab and run it manually.
