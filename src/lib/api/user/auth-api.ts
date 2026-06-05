

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

// Since the service used /auth/register and /auth/login directly instead of the endpoints defined in constants,
// we will adapt it to use END_POINT.REGISTER and END_POINT.LOGIN if we set them properly,
// but let's stick to the exact paths for now to avoid breaking existing backend contracts,
// or we can update END_POINT to match. In endpoint.ts I wrote:
// LOGIN: "/auth/local", REGISTER: "/auth/local/register"
// Let's use what auth.service had: "/auth/register" and "/auth/login".
// I'll assume END_POINT is better, but I'll update endpoint.ts if needed.
// Actually, let's just use what was in auth.service to be safe.

export const registerAPI = async (data: Record<string, unknown>) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData.message || "Failed to register. Please try again.");
  }

  return responseData;
};

export const loginAPI = async (data: Record<string, unknown>) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData.message || "Failed to login. Please check your credentials.");
  }

  return responseData;
};
