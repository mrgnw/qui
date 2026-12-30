/*
 * Copyright (c) 2025-2026, s0up and the autobrr contributors.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import { tryOIDCAutoRedirect } from "@/lib/oidc-auto-redirect"
import { useCallback, useEffect, useRef } from "react"

export function useOIDCRedirect(automaticURL: string | undefined) {
  const started = useRef(false)
  const redirect = useCallback((url: string, replace = false) => {
    if (started.current || (replace && !tryOIDCAutoRedirect())) return
    started.current = true
    if (replace) window.location.replace(url)
    else window.location.assign(url)
  }, [])

  useEffect(() => {
    if (!automaticURL) return
    const pending = window.setTimeout(() => redirect(automaticURL, true), 0)
    return () => window.clearTimeout(pending)
  }, [automaticURL, redirect])

  return redirect
}
