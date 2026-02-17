
'use client';
export interface AuthResponse {
  token: string;
  success: string;
  scopeList: any;
}

export const setAuthHeader = (token: string | null): HeadersInit => {
  if (token) {
    return {
      'Authorization': token,
      'Content-Type': 'application/json',
    };
  } else {
    return {
      'Content-Type': 'application/json',
    };
  }
};

export const authenticateUser = async (name: string): Promise<AuthResponse> => {
  try {
    const response = await fetch('https://fruitbackend-5rhh.onrender.com/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name }),
    });

    if (!response.ok) {
      throw new Error('Authentication failed');
    }

    const data: AuthResponse = await response.json();
    
    // Save token and user data to localStorage
    localStorage.setItem('authToken', data.token);

    return data.scopeList;
  } catch (error) {
    console.error(error);
    throw new Error('Authentication failed');
  }
};
export const registryUser = async (name: string) => {
  try {
    const response = await fetch('https://fruitbackend-5rhh.onrender.com/api/users/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name }),
    });

    if (!response.ok) {
      return 'error';
    }
    // authenticateUser(name);
    const success = 'register';
    return success;
  } catch (error) {
    console.error(error);
  }
};
export const startTokenRefresh = async () => {
  const token = localStorage.getItem('authToken');
  if (token) {
    try {
      const response = await fetch('https://fruitbackend-5rhh.onrender.com/api/users/refresh', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token
        }
      });

      if (response.ok) {
        const data = await response.json();
        const newToken = data.token; // Assuming the new token is returned in the response
        localStorage.setItem('authToken', newToken);
      } else {
        // Handle error, e.g., token refresh failed
        console.error('Token refresh failed');
      }
    } catch (error) {
      console.error('Error during token refresh:', error);
    }
  }
}