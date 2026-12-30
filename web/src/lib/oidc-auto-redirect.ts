/*
 * Copyright (c) 2025-2026, s0up and the autobrr contributors.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import { getBaseUrl } from "./base-url"

function attemptKey(): string {
  return `qui:oidc-auto-redirect:${getBaseUrl()}`
}

export function tryOIDCAutoRedirect(): boolean {
  try {
    const key = attemptKey()
    if (sessionStorage.getItem(key) !== null) return false
    sessionStorage.setItem(key, "1")
    return true
  } catch {
    return false
  }
}

export function clearOIDCAutoRedirectAttempt(): void {
  try {
    sessionStorage.removeItem(attemptKey())
  } catch {
    return
  }
}
