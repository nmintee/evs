export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const authService = {
  async register(data: any) {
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
  },

  async login(data: any) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData.message || "Failed to login. Please check your credentials."
      );
    }

    return responseData;
  },
};
