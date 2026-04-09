---
summary: "Set up Agent Smith as a digital employee baseline for trusted team and shared-inbox workflows."
read_when:
  - You want a multi-user or shared-inbox setup
  - You are deciding between personal assistant and digital employee onboarding
title: "Agent Smith Digital Employee Setup"
sidebarTitle: "Digital Employee"
---

# Agent Smith Digital Employee Setup

Agent Smith is the new digital-employee direction for this codebase. It can be
onboarded as either a personal assistant or a digital employee. The digital
employee edition is the safer local baseline for trusted teams that share
channels, workspaces, or inboxes.

During the migration, the CLI command and package name still use `openclaw`.

It does **not** turn one Gateway into a hostile multi-tenant boundary. If
different groups should not share delegated tool authority, use separate
gateways, credentials, and ideally separate OS users or hosts. See
[Security](/gateway/security).

## When to use it

- You want one agent to serve a trusted team or shared inbox
- You want onboarding to frame OpenClaw as a team-facing digital employee
- You need safer local defaults without building a full org/RBAC layer first

## What the edition does today

- Interactive local onboarding can prompt for **Personal assistant** or
  **Digital employee**
- `openclaw onboard --edition employee` selects the digital employee path
  explicitly
- Local setup keeps `session.dmScope: "per-channel-peer"` when unset so direct
  messages stay isolated per peer
- Local setup keeps `tools.profile: "coding"` when unset so filesystem/runtime
  tools stay available without jumping to the unrestricted `full` profile

## Recommended command

```bash
openclaw onboard --edition employee --install-daemon
```

Then:

1. Keep the Gateway on loopback unless you have a clear remote-access plan
2. Connect the collaboration channels you actually need
3. Create separate agents/workspaces for distinct teams or responsibilities
4. Keep tool access narrow and approval-friendly

## Recommended topology for multi-user agents

- One Gateway per trust boundary
- One agent per team, workspace, or job family
- Pairing/allowlists on every inbound DM surface
- Strong current-generation model for any tool-enabled or shared inbox
- Separate credentials and storage when teams should not share authority

## Related docs

- [Getting Started](/start/getting-started)
- [Onboarding Overview](/start/onboarding-overview)
- [Onboarding (CLI)](/start/wizard)
- [Multi-agent](/concepts/multi-agent)
- [Security](/gateway/security)
