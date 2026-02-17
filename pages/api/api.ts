'use client';
import { AuthResponse, setAuthHeader } from "./auth";

interface ApiResponse {
  [key: string]: any; // Define more specific structure if known
}

export const fetchBuy = async (url: string, tools:string, scope:string, usedToken:string) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/inventories/${url}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({tools, scope, usedToken}),
    })
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}
export const fetchInventoryData = async (url:string) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/inventories/${url}`, {
    // const response = await fetch(`http://localhost:5000/api/inventories/${url}`, {
      method:'GET',
      headers
    })
    const data: ApiResponse = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}
export const fetchChangeInventoryData = async (url:string, tools: string, scope: string) => {
  
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/inventories/update/${url}`, {
      method:'POST',
      headers, 
      body:JSON.stringify({tools, scope}),
    })
    const data: ApiResponse = await response.json();
    
    return data;
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}
export const fetchSetBonusData = async (url:string, scope: string) => {
  
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/bonus/update/${url}`, {
    // const response = await fetch(`http://localhost:5000/api/bonus/update/${url}`, {
      method:'POST',
      headers, 
      body:JSON.stringify({scope})
    })
    const data: ApiResponse = await response.json();
    
    return data;
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}
export const fetchSaveState = async (statePlot: any, plotNo: number) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  const num: number = plotNo;
  const plotNumber: number = parseInt((num / 100).toString(), 10);
  const rawData = JSON.stringify({
    no: plotNo,
    data: statePlot
  })

  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/landData/${plotNumber}`, {
    // const response = await fetch(`http://localhost:5000/api/landData/${plotNumber}`, {
      method:'POST',
      headers, 
      body:JSON.stringify({
        no: plotNo,
        data: statePlot
      }),
    })
    const data: ApiResponse = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}
export const fetchGetLandData = async (plotLevel: number) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/landData/${plotLevel}`, {
    // const response = await fetch(`http://localhost:5000/api/landData/${plotLevel}`, {
      method:'GET',
      headers,
    })
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}
export const fetchGetTasksData = async () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/bonus/getStatus`, {
    // const response = await fetch(`http://localhost:5000/api/bonus/getStatus`, {
      method: 'GET',
      headers
    });
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}

export const fetchGetTaskListData = async () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/bonus/TaskList`, {
    // const response = await fetch(`http://localhost:5000/api/bonus/TaskList`, {
      method: 'GET',
      headers
    });
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to fetch data');
  }
}

export const fetchUpdateTask = async (title: string, isSpecialTask: boolean) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/bonus/updateTaskList`, {
    // const response = await fetch(`http://localhost:5000/api/bonus/updateTaskList`, {
      method: 'POST',
      headers,
      body:JSON.stringify({
        title: title,
        isSpecialTask: isSpecialTask
      }),
    })
    const data = await response.json();
    return data;
  } catch (error) {
    
  }
}

export const fetchClaimedTask = async (title: string, coin: string, isSpecialTask: boolean) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/bonus/claim-task`, {
    // const response = await fetch(`http://localhost:5000/api/bonus/claim-task`, {
      method: 'POST',
      headers,
      body:JSON.stringify({
        title: title,
        coin: coin,
        isSpecialTask: isSpecialTask
      }),
    })
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

export const fetchGetReferralLink = async () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  const headers = setAuthHeader(token);
  try {
    const response = await fetch(`https://fruitbackend-5rhh.onrender.com/api/referral/link`, {
    // const response = await fetch(`http://localhost:5000/api/referral/link`, {
      method: 'GET',
      headers
    })
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}

// Function to handle token refresh
const handleTokenRefresh = async (): Promise<void> => {
  const token = localStorage.getItem('authToken');

  if (!token) {
    console.error('No auth token found in localStorage');
    return;
  }

  try {
    const response = await fetch('https://fruitbackend-5rhh.onrender.com/api/users/refresh', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token, // Send the token in the Authorization header
      },
      body: JSON.stringify({ token: token }), // Send the token in the request body
    });

    if (!response.ok) {
      throw new Error('Failed to refresh token');
    }

    const data: AuthResponse = await response.json();
    const newToken = data.token;

    // Update token in localStorage and set for future requests
    localStorage.setItem('authToken', newToken);    
  } catch (error) {
    console.error('Error refreshing token:', error);
    throw new Error('Failed to refresh token');
  }
};

export const startTokenRefresh = (): void => {
  const refreshInterval = 1000 * 3000; // 3000 seconds in milliseconds
  
  setInterval(async () => {
    try {
      await handleTokenRefresh();
    } catch (error) {
      console.error('Token refresh error:', error);
    }
  }, refreshInterval);
};