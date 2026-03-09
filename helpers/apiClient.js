import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://bookstore.toolsqa.com',
  headers: {
    'Content-Type': 'application/json',
  },
  validateStatus: () => true, // дозволяє самим перевіряти статуси через expect
});

export function logRequest(method, url, data = null) {
  console.log(`\nREQUEST: ${method.toUpperCase()} ${url}`);
  if (data) {
    console.log('BODY:', JSON.stringify(data, null, 2));
  }
}

export function logResponse(response) {
  console.log(`RESPONSE STATUS: ${response.status}`);
  console.log('RESPONSE BODY:', JSON.stringify(response.data, null, 2));
}

export function handleApiError(error, customMessage = 'API request failed') {
  if (error.response) {
    throw new Error(
      `${customMessage}. Status: ${error.response.status}. Body: ${JSON.stringify(error.response.data)}`
    );
  }

  if (error.request) {
    throw new Error(`${customMessage}. No response received from server.`);
  }

  throw new Error(`${customMessage}. ${error.message}`);
}