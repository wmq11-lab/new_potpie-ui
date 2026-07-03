const LOCAL_API_PORT = process.env.NEXT_PUBLIC_API_PORT || "8001";
const LOCAL_WORKFLOWS_PORT = process.env.NEXT_PUBLIC_WORKFLOWS_PORT || "8002";

function configuredApiBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    `http://127.0.0.1:${LOCAL_API_PORT}`
  );
}

/**
 * Potpie legacy API origin (:8001).
 * In local dev, browser calls use the same hostname as the UI page so any LAN IP works
 * without editing .env when your machine's address changes.
 */
export function getApiBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_ENV === "local") {
    if (typeof window !== "undefined") {
      return `${window.location.protocol}//${window.location.hostname}:${LOCAL_API_PORT}`;
    }
    return `http://127.0.0.1:${LOCAL_API_PORT}`;
  }
  return configuredApiBaseUrl();
}

/** Alias used by chat/streaming code paths. */
export function getConversationBaseUrl(): string {
  return getApiBaseUrl();
}

export function getSubscriptionBaseUrl(): string {
  return getApiBaseUrl();
}

export function getWorkflowBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_ENV === "local") {
    if (typeof window !== "undefined") {
      return `${window.location.protocol}//${window.location.hostname}:${LOCAL_WORKFLOWS_PORT}`;
    }
    return `http://127.0.0.1:${LOCAL_WORKFLOWS_PORT}`;
  }
  return (
    process.env.NEXT_PUBLIC_WORKFLOW_BASE_URL ||
    process.env.NEXT_PUBLIC_WORKFLOWS_URL ||
    ""
  );
}

export function getWorkflowsBaseUrl(): string {
  return getWorkflowBaseUrl();
}

/** Current UI origin (for redirects / OAuth callbacks in local dev). */
export function getAppBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_ENV === "local" && typeof window !== "undefined") {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}
