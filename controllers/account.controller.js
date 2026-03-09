import { apiClient, logRequest, logResponse, handleApiError } from '../helpers/apiClient.js';

export class AccountController {
  async generateToken(credentials) {
    try {
      const url = '/Account/v1/GenerateToken';
      logRequest('post', url, credentials);

      const response = await apiClient.post(url, credentials);

      logResponse(response);
      return response;
    } catch (error) {
      handleApiError(error, 'Generate token request failed');
    }
  }

  async authorized(credentials) {
    try {
      const url = '/Account/v1/Authorized';
      logRequest('post', url, credentials);

      const response = await apiClient.post(url, credentials);

      logResponse(response);
      return response;
    } catch (error) {
      handleApiError(error, 'Authorized request failed');
    }
  }

  async getUser(userId, token) {
    try {
      const url = `/Account/v1/User/${userId}`;
      logRequest('get', url);

      const response = await apiClient.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      logResponse(response);
      return response;
    } catch (error) {
      handleApiError(error, 'Get user request failed');
    }
  }
}