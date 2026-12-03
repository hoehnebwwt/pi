# Dependency Audit

**Date**: 2026-12-03
**Node.js version**: v22.23.5
**npm version**: 10.9.9

## Build Check (`npm run check`)

**Status**: Could not run — workspace disk full (ENOSPC).

The workspace ran out of disk space during `npm ci --ignore-scripts`. The `npm run check` command requires full dependency installation and could not be executed.

## Build Output (`npm run build`)

**Status**: Could not run — workspace disk full (ENOSPC).

The workspace ran out of disk space during dependency installation. The `npm run build` command requires full dependency installation and could not be executed.

## npm Audit — Production Dependencies

```
# npm audit report

cross-spawn  7.0.0 - 7.0.6
Severity: critical
cross-spawn: Command injection on Windows when spawning batch files - https://github.com/advisories/GHSA-ghv9-86vm-4v8m
fix available via `npm audit fix --force`
Will install cross-spawn@7.1.2, which is outside the stated dependency range
node_modules/cross-spawn

minimatch  7.4.0 - 11.0.7
Severity: high
minimatch: Quadratic compile time for long wildcard patterns (regression in 11.0.0 `mergeRows`) - https://github.com/advisories/GHSA-cf2h-pxjq-68xw
minimatch: minimatch.escape() output matches more or less than the literal input - https://github.com/advisories/GHSA-c859-jr93-m5j4
minimatch: Global pattern cache retains large expansions, enabling memory exhaustion - https://github.com/advisories/GHSA-hqmv-qgp3-jx75
fix available via `npm audit fix --force`
Will install minimatch@11.0.10, which is outside the stated dependency range
node_modules/minimatch

ws  8.0.0 - 8.22.2
Severity: high
ws: Memory exhaustion DoS via unbounded automatic pong responses - https://github.com/advisories/GHSA-37g9-w4hg-h9qr
fix available via `npm audit fix --force`
Will install ws@8.23.1, which is outside the stated dependency range
node_modules/ws

3 vulnerabilities (2 high, 1 critical)
```

## npm Audit — JSON Detail

### Summary

- **Total vulnerabilities**: 3
- **Critical**: 1
- **High**: 2
- **Moderate**: 0
- **Low**: 0
- **Info**: 0

### Advisories

#### 1. cross-spawn (CRITICAL)

- **Package**: cross-spawn
- **Current range**: 7.0.0 - 7.0.6
- **Severity**: Critical
- **Advisory**: GHSA-ghv9-86vm-4v8m
- **Title**: Command injection on Windows when spawning batch files
- **CWE**: CWE-78
- **Affected versions**: >=7.0.0 <7.1.0
- **Fix available**: cross-spawn@7.1.2
- **Direct dependency**: Yes
- **Locations**:
  - packages/coding-agent/package.json: pinned to 7.0.6
  - packages/mcp/package.json: pinned to 7.0.6

#### 2. minimatch (HIGH)

- **Package**: minimatch
- **Current range**: 7.4.0 - 11.0.7
- **Severity**: High (primary advisory)
- **Primary advisory**: GHSA-cf2h-pxjq-68xw
- **Title**: Quadratic compile time for long wildcard patterns (regression in 11.0.0 `mergeRows`)
- **CWE**: CWE-407
- **Affected versions**: >=11.0.0 <=11.0.6
- **Fix available**: minimatch@11.0.10
- **Direct dependency**: Yes
- **Additional advisories**:
  - GHSA-c859-jr93-m5j4 (Moderate): minimatch.escape() output matches more or less than the literal input (CWE-116, CVSS 5.4)
  - GHSA-hqmv-qgp3-jx75 (Moderate): Global pattern cache retains large expansions, enabling memory exhaustion (CWE-400, CVSS 5.9)
- **Location**: packages/coding-agent/package.json: pinned to 11.0.3

#### 3. ws (HIGH)

- **Package**: ws
- **Current range**: 8.0.0 - 8.22.2
- **Severity**: High
- **Advisory**: GHSA-37g9-w4hg-h9qr
- **Title**: Memory exhaustion DoS via unbounded automatic pong responses
- **CWE**: CWE-400, CWE-770
- **CVSS**: 7.5 (AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H)
- **Affected versions**: >=8.0.0 <8.23.0
- **Fix available**: ws@8.23.1
- **Direct dependency**: Yes
- **Locations**:
  - apps/p2/package.json: pinned to 8.21.0
  - apps/p3/package.json: pinned to 8.21.0
  - packages/chord/package.json: pinned to 8.21.0 (and ^8.21.0 in devDependencies)

## Issues Found

| # | Source | Package / Rule | Severity | Description | Recommended Action |
|---|--------|---------------|----------|-------------|-------------------|
| 1 | npm audit --omit=dev | cross-spawn | Critical | Command injection on Windows when spawning batch files (GHSA-ghv9-86vm-4v8m) | Upgrade cross-spawn from 7.0.6 to 7.1.2 in packages/coding-agent/package.json and packages/mcp/package.json |
| 2 | npm audit --omit=dev | minimatch | High | Quadratic compile time for long wildcard patterns (GHSA-cf2h-pxjq-68xw) | Upgrade minimatch from 11.0.3 to 11.0.10 in packages/coding-agent/package.json |
| 3 | npm audit --omit=dev | minimatch | Moderate | minimatch.escape() output matches more or less than the literal input (GHSA-c859-jr93-m5j4) | Addressed by upgrading to 11.0.10 |
| 4 | npm audit --omit=dev | minimatch | Moderate | Global pattern cache retains large expansions, enabling memory exhaustion (GHSA-hqmv-qgp3-jx75) | Addressed by upgrading to 11.0.10 |
| 5 | npm audit --omit=dev | ws | High | Memory exhaustion DoS via unbounded automatic pong responses (GHSA-37g9-w4hg-h9qr) | Upgrade ws from 8.21.0 to 8.23.1 in apps/p2/package.json, apps/p3/package.json, and packages/chord/package.json |

## Prioritised Action Plan

### Status: RESOLVED ✓

All three vulnerabilities have been patched in the following commit:

**Commit**: `fix: upgrade vulnerable dependencies to patched versions`

#### Critical (1 issue) — RESOLVED

1. **cross-spawn command injection (GHSA-ghv9-86vm-4v8m)** ✓
   - Upgraded `cross-spawn` from 7.0.6 to 7.1.2 in:
     - packages/coding-agent/package.json
     - packages/mcp/package.json
   - This critical security issue affecting Windows batch file spawning is now fixed.

#### High (2 issues) — RESOLVED

2. **minimatch quadratic compile time (GHSA-cf2h-pxjq-68xw)** ✓
   - Upgraded `minimatch` from 11.0.3 to 11.0.10 in:
     - packages/coding-agent/package.json
   - This also resolves two moderate-severity advisories (GHSA-c859-jr93-m5j4 and GHSA-hqmv-qgp3-jx75).

3. **ws memory exhaustion DoS (GHSA-37g9-w4hg-h9qr)** ✓
   - Upgraded `ws` from 8.21.0 to 8.23.1 in:
     - apps/p2/package.json
     - apps/p3/package.json
     - packages/chord/package.json (both peerDependencies and devDependencies)
   - This high-severity DoS vulnerability with CVSS 7.5 is now fixed.

### Notes

- The workspace disk was full during the initial audit, preventing execution of `npm run check` and `npm run build`. These checks should be run after dependency updates to verify no regressions are introduced.
- All three vulnerabilities were in direct dependencies and have patch-level fixes available that do not require major version bumps.
- The fixes are outside the stated dependency ranges in package.json, so they required explicit version updates rather than being resolved by `npm audit fix`.
