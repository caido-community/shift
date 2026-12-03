# Changelog

All notable changes to Shift are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.5.0] - 2026-12-03

### Changed

- The interface uses the Caido design system, so colours, type and spacing match Caido and follow the active theme, including light mode.

## [2.3.0] - 2026-03-23

### Added

- Custom agents that bundle skills, custom instructions, allowed Convert workflows, optional allowlisted binaries and collection-based auto-launch rules.
- (Experimental) Background agents for Shift Float, for longer multi-step tasks.
- `Focus` and `Wildcard` agent modes, to keep testing scoped to the current endpoint or let the agent explore the app and HTTP history more broadly.
- Reasoning effort selection.
- Running external binaries in custom agents through an allowlist, for tools like `ffuf`.
- New models.

### Changed

- Skills can be attached always or loaded on demand, with descriptions that help the agent decide when to load the full instructions.
- Context handling uses fewer tokens, which lowers prompt size and cost.
- The default agent iteration limit is 100.
- Settings include experimental feature flags and an OpenRouter option to prioritize the faster Nitro providers.

### Fixed

- Shift Agent reliability.
- Agent performance while it is running.

## [2.2.2] - 2026-02-01

### Added

- Kimi K2.5 as a model option through OpenRouter.
- The Float window can be resized by dragging its edges.
- Skills can launch automatically when a request is sent to a specific Replay collection.
- Global skills can have project-specific content that is appended when used in that project.
- The agent can list and run Convert workflows.

### Changed

- The Launch Dialog UI is improved.

### Fixed

- Indicators did not persist after reloading the page.
- Tab indicator icons did not display correctly.
- The Shift Agent was not removed when its Replay session was deleted.
- CRLF line ending issues with some tools.
- The agent did not show the aborted state when stopped mid-execution.
- Incomplete tool calls during streaming.

## [2.2.0] - 2026-01-22

### Added

- A model selector that makes it easy to switch between providers.
- Multiple messages can be queued without waiting for the agent to finish.
- Checkpoints to revert requests to an earlier state with the undo icon.

### Changed

- The agent sidebar is resizable.
- Chat history is saved and persists after restarting Caido.
- Errors are less intrusive and include an option to copy a debug trace.
- Various visual improvements throughout the interface.
- Agent context management uses fewer tokens, which lowers cost.
- Internal changes make Shift more reliable.

## [1.0.7] - 2025-10-06

### Changed

- The license changed from AGPLv3 to MIT.
- Releases are immutable.

## [0.2.1] - 2025-07-16

### Fixed

- Some CSS issues.
