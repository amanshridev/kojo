import { BASE_URL } from ".";


export const API_CALL = async (
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  body: any = null,
  token: string | null = null,
  setLoading: ((v: boolean) => void) | null = null,
  isFormData: boolean = false
) => {
  try {
    setLoading?.(true);

    const url = endpoint.startsWith("http")
      ? endpoint
      : `${BASE_URL}${endpoint}`;

    const headers: any = {
      'Accept': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    let requestBody = null;

    if (method !== 'GET' && body) {
      if (isFormData) {
        requestBody = objectToFormData(body);
        // ❌ DO NOT set Content-Type for FormData, fetch will handle it
      } else {
        headers['Content-Type'] = 'application/json';
        requestBody = JSON.stringify(body);
      }
    }

    const response = await fetch(url, {
      method,
      headers,
      body: requestBody,
    });

    const text = await response.text();

    try {
      const json = JSON.parse(text);
      return { ...json, success: response.ok };
    } catch {
      console.log('Non JSON response:', text);
      return { success: response.ok, message: text || 'Something went wrong' };
    }
  } catch (error: any) {
    console.error(`API Error [${method} ${endpoint}]:`, error);
    return { success: false, message: error?.message || 'Network error' };
  } finally {
    setLoading?.(false);
  }
};

