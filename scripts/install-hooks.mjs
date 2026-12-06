#!/usr/bin/env node
// Points git at the versioned hooks in .githooks/ (runs on `pnpm install` via the "prepare" script).
// Silently does nothing outside a git checkout (e.g. when the folder was downloaded as a zip).
import { execFileSync } from 'node:child_process';

try {
  execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { stdio: 'ignore' });
} catch {
  /* not a git repository, or git is unavailable */
}
