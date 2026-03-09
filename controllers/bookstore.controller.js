import { apiClient, logRequest, logResponse, handleApiError } from '../helpers/apiClient.js';

export class BookStoreController {
  async getAllBooks() {
    try {
      const url = '/BookStore/v1/Books';
      logRequest('get', url);

      const response = await apiClient.get(url);

      logResponse(response);
      return response;
    } catch (error) {
      handleApiError(error, 'Get all books request failed');
    }
  }

  async getBookByIsbn(isbn) {
    try {
      const url = `/BookStore/v1/Book?ISBN=${isbn}`;
      logRequest('get', url);

      const response = await apiClient.get(url);

      logResponse(response);
      return response;
    } catch (error) {
      handleApiError(error, 'Get book by ISBN request failed');
    }
  }

  async addBooksToUser(userId, token, isbns) {
    try {
      const url = '/BookStore/v1/Books';

      const body = {
        userId,
        collectionOfIsbns: isbns.map((isbn) => ({ isbn })),
      };

      logRequest('post', url, body);

      const response = await apiClient.post(url, body, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      logResponse(response);
      return response;
    } catch (error) {
      handleApiError(error, 'Add books request failed');
    }
  }

  async deleteAllBooks(userId, token) {
    try {
      const url = `/BookStore/v1/Books?UserId=${userId}`;
      logRequest('delete', url);

      const response = await apiClient.delete(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      logResponse(response);
      return response;
    } catch (error) {
      handleApiError(error, 'Delete all books request failed');
    }
  }

  async deleteBook(userId, isbn, token) {
    try {
      const url = '/BookStore/v1/Book';
      const body = {
        userId,
        isbn,
      };

      logRequest('delete', url, body);

      const response = await apiClient.delete(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: body,
      });

      logResponse(response);
      return response;
    } catch (error) {
      handleApiError(error, 'Delete single book request failed');
    }
  }
}