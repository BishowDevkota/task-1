import { ApiError, ApiResponse } from "@/types";

const BASE_URL = "https://fakestoreapi.com";

// ─── Token Storage (server-safe) ─────────────────────────────────────────────

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("auth_token");
}

// ─── Core API Interceptor ─────────────────────────────────────────────────────

// Next.js extends native fetch with cache/next options
type NextRequestInit = RequestInit & {
  next?: { revalidate?: number | false; tags?: string[] };
};

interface RequestOptions extends NextRequestInit {
  params?: Record<string, string | number | undefined>;
  authenticated?: boolean;
}

async function apiInterceptor<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> {
  const { params, authenticated = false, ...fetchOptions } = options;

  // Build URL with query params
  const url = new URL(`${BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }

  // Build headers
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(fetchOptions.headers || {}),
  };

  if (authenticated) {
    const token = getAuthToken();
    if (token) {
      (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
    }
  }

  try {
    // fetchOptions retains `next` for Next.js SSR cache control
    const response = await fetch(url.toString(), {
      ...fetchOptions,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const error: ApiError = {
        message:
          errorData.message ||
          getStatusMessage(response.status) ||
          "An unexpected error occurred",
        status: response.status,
      };
      return { data: null, error };
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return { data: null, error: null };
    }

    const data: T = await response.json();
    return { data, error: null };
  } catch (err) {
    const error: ApiError = {
      message:
        err instanceof Error
          ? err.message
          : "Network error: Unable to connect to the server",
      status: undefined,
    };
    return { data: null, error };
  }
}

function getStatusMessage(status: number): string {
  const messages: Record<number, string> = {
    400: "Bad request — please check your input",
    401: "Unauthorized — please log in",
    403: "Forbidden — you don't have permission",
    404: "Not found",
    429: "Too many requests — please slow down",
    500: "Server error — please try again later",
    503: "Service unavailable — please try again later",
  };
  return messages[status] || `HTTP Error ${status}`;
}

// ─── Typed HTTP Methods ───────────────────────────────────────────────────────

export const api = {
  get: <T>(
    endpoint: string,
    options?: Omit<RequestOptions, "method" | "body">
  ) => apiInterceptor<T>(endpoint, { ...options, method: "GET" }),

  post: <T>(
    endpoint: string,
    body: unknown,
    options?: Omit<RequestOptions, "method">
  ) =>
    apiInterceptor<T>(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(body),
    }),

  put: <T>(
    endpoint: string,
    body: unknown,
    options?: Omit<RequestOptions, "method">
  ) =>
    apiInterceptor<T>(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(body),
    }),

  delete: <T>(
    endpoint: string,
    options?: Omit<RequestOptions, "method" | "body">
  ) => apiInterceptor<T>(endpoint, { ...options, method: "DELETE" }),
};

// ─── Products API ─────────────────────────────────────────────────────────────

export const productsApi = {
  getAll: (sort?: "asc" | "desc", limit?: number) =>
    api.get<import("@/types").Product[]>("/products", {
      params: { sort, limit },
      next: { revalidate: 60 },
    }),

  getById: (id: number) =>
    api.get<import("@/types").Product>(`/products/${id}`, {
      next: { revalidate: 60 },
    }),

  getCategories: () =>
    api.get<string[]>("/products/categories", {
      next: { revalidate: 300 },
    }),
};

// ─── Auth API ─────────────────────────────────────────────────────────────────

export const authApi = {
  login: (credentials: import("@/types").LoginCredentials) =>
    api.post<import("@/types").LoginResponse>("/auth/login", credentials),

  getUsers: () => api.get<import("@/types").User[]>("/users"),

  getUserById: (id: number) => api.get<import("@/types").User>(`/users/${id}`),
};
