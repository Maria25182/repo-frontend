const DEFAULT_BASE_URL = "http://localhost:8000";

const normalizeBaseUrl = (url) => {
  if (!url || typeof url !== "string") {
    return DEFAULT_BASE_URL;
  }
  return url.replace(/\/+$/, "");
};

const ENV_BASE_URL =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_API_BASE_URL) ||
  (typeof process !== "undefined" &&
    process.env &&
    process.env.VITE_API_BASE_URL) ||
  "";

export const baseURL = normalizeBaseUrl(ENV_BASE_URL);

export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

const buildUrl = (endpoint) => {
  if (!endpoint || typeof endpoint !== "string") {
    throw new ApiError("Endpoint inválido");
  }

  if (/^https?:\/\//i.test(endpoint)) {
    return endpoint;
  }

  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${baseURL}${path}`;
};

const parseResponse = async (response) => {
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");

  if (isJson) {
    try {
      return await response.json();
    } catch {
      return null;
    }
  }

  try {
    return await response.text();
  } catch {
    return null;
  }
};

export const apiRequest = async (endpoint, options = {}) => {
  const { headers = {}, ...restOptions } = options;

  let response;
  try {
    response = await fetch(buildUrl(endpoint), {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...headers,
      },
      ...restOptions,
    });
  } catch (error) {
    throw new ApiError(
      "No se pudo conectar con el servidor",
      0,
      error instanceof Error ? error.message : error
    );
  }

  const data = await parseResponse(response);

  if (!response.ok) {
    const message =
      (data && typeof data === "object" && (data.detail || data.message)) ||
      `Error HTTP ${response.status}`;
    throw new ApiError(message, response.status, data);
  }

  return data;
};

export const getHealth = () => apiRequest("/health");