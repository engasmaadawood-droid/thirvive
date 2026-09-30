// Supabase edge function — proxied through Vite in dev, direct in production
const BASE = import.meta.env.VITE_API_BASE ?? "/make-server-9d75f425";

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error ?? res.statusText);
  }
  return res.json();
}

const get = <T>(path: string) => request<T>("GET", path);
const post = <T>(path: string, body: unknown) => request<T>("POST", path, body);
const put = <T>(path: string, body: unknown) => request<T>("PUT", path, body);
const del = <T>(path: string) => request<T>("DELETE", path);

export const api = {
  business: {
    get: () => get<any>("/business"),
    update: (data: any) => put<any>("/business", data),
  },
  cashPath: {
    get: (horizon: "13w" | "12m" | "24m" | "36m" = "13w") => get<any>(`/cash-path?horizon=${horizon}`),
  },
  receivables: {
    list: () => get<any[]>("/receivables"),
    create: (data: any) => post<any>("/receivables", data),
    update: (id: string, data: any) => put<any>(`/receivables/${id}`, data),
    remove: (id: string) => del<any>(`/receivables/${id}`),
  },
  payables: {
    list: () => get<any[]>("/payables"),
    create: (data: any) => post<any>("/payables", data),
    update: (id: string, data: any) => put<any>(`/payables/${id}`, data),
    remove: (id: string) => del<any>(`/payables/${id}`),
  },
  recurring: {
    list: () => get<any[]>("/recurring"),
    create: (data: any) => post<any>("/recurring", data),
    update: (id: string, data: any) => put<any>(`/recurring/${id}`, data),
    remove: (id: string) => del<any>(`/recurring/${id}`),
  },
  workItems: {
    list: () => get<any[]>("/work-items"),
    create: (data: any) => post<any>("/work-items", data),
    update: (id: string, data: any) => put<any>(`/work-items/${id}`, data),
  },
  leakage: {
    get: () => get<{ count: number; opportunities: any[] }>("/leakage"),
  },
  actions: {
    list: () => get<any[]>("/actions"),
    create: (data: any) => post<any>("/actions", data),
    update: (id: string, data: any) => put<any>(`/actions/${id}`, data),
  },
  evidence: {
    list: () => get<any[]>("/evidence"),
  },
  outcomes: {
    list: () => get<any[]>("/outcomes"),
    create: (data: any) => post<any>("/outcomes", data),
  },
  aiConnections: {
    list: () => get<any[]>("/ai-connections"),
    create: (data: any) => post<any>("/ai-connections", data),
    remove: (id: string) => del<any>(`/ai-connections/${id}`),
  },
};
