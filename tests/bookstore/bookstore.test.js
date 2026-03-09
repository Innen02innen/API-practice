import { AccountController } from '../../controllers/account.controller.js';
import { BookStoreController } from '../../controllers/bookstore.controller.js';
import { testUser } from '../../test-data/user.js';

describe('HW 15.1 - Error Handling and Controllers for Book Store API', () => {
  const accountController = new AccountController();
  const bookStoreController = new BookStoreController();

  let token;
  let userId;
  let firstBookIsbn;
  let secondBookIsbn;

  beforeAll(async () => {
    const tokenResponse = await accountController.generateToken(testUser);

    expect(tokenResponse.status).toBe(200);
    expect(tokenResponse.data).toHaveProperty('token');
    expect(tokenResponse.data).toHaveProperty('status');
    expect(tokenResponse.data).toHaveProperty('result');

    token = tokenResponse.data.token;

    const authResponse = await accountController.authorized(testUser);

    expect(authResponse.status).toBe(200);
    expect(authResponse.data).toBe(true);

    userId = testUser.userId;

    const booksResponse = await bookStoreController.getAllBooks();

    expect(booksResponse.status).toBe(200);
    expect(Array.isArray(booksResponse.data.books)).toBe(true);
    expect(booksResponse.data.books.length).toBeGreaterThan(1);

    firstBookIsbn = booksResponse.data.books[0].isbn;
    secondBookIsbn = booksResponse.data.books[1].isbn;

    await bookStoreController.deleteAllBooks(userId, token);
  });

  afterEach(async () => {
    await bookStoreController.deleteAllBooks(userId, token);
  });

  test('should return the list of all books', async () => {
    const response = await bookStoreController.getAllBooks();

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('books');
    expect(Array.isArray(response.data.books)).toBe(true);
    expect(response.data.books.length).toBeGreaterThan(0);
    expect(response.data.books[0]).toHaveProperty('isbn');
    expect(response.data.books[0]).toHaveProperty('title');
    expect(response.data.books[0]).toHaveProperty('author');
  });

  test('should return book details by valid ISBN', async () => {
    const response = await bookStoreController.getBookByIsbn(firstBookIsbn);

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('isbn', firstBookIsbn);
    expect(response.data).toHaveProperty('title');
    expect(response.data).toHaveProperty('author');
    expect(response.data).toHaveProperty('publisher');
  });

  test('should return an error for invalid ISBN', async () => {
    const response = await bookStoreController.getBookByIsbn('invalid-isbn-123');

    expect(response.status).toBe(400);
    expect(response.data).toHaveProperty('code');
    expect(response.data).toHaveProperty('message');
  });

  test('should add one book to the user collection', async () => {
    const response = await bookStoreController.addBooksToUser(userId, token, [firstBookIsbn]);

    expect(response.status).toBe(201);
    expect(response.data).toHaveProperty('books');
    expect(Array.isArray(response.data.books)).toBe(true);
    expect(response.data.books[0]).toHaveProperty('isbn', firstBookIsbn);
  });

  test('should add two books to the user collection', async () => {
    const response = await bookStoreController.addBooksToUser(userId, token, [
      firstBookIsbn,
      secondBookIsbn,
    ]);

    expect(response.status).toBe(201);
    expect(response.data).toHaveProperty('books');
    expect(response.data.books.length).toBe(2);
    expect(response.data.books[0]).toHaveProperty('isbn');
    expect(response.data.books[1]).toHaveProperty('isbn');
  });

  test('should return an error when authorization token is missing', async () => {
    const response = await bookStoreController.addBooksToUser(userId, '', [firstBookIsbn]);

    expect([401, 403]).toContain(response.status);
    expect(response.data).toHaveProperty('message');
  });

  test('should delete a book from the user collection', async () => {
    const addResponse = await bookStoreController.addBooksToUser(userId, token, [firstBookIsbn]);
    expect(addResponse.status).toBe(201);

    const deleteResponse = await bookStoreController.deleteBook(userId, firstBookIsbn, token);

    expect([204, 200]).toContain(deleteResponse.status);

    const userResponse = await accountController.getUser(userId, token);

    expect(userResponse.status).toBe(200);

    const userBooks = userResponse.data.books || [];
    const foundBook = userBooks.find((book) => book.isbn === firstBookIsbn);

    expect(foundBook).toBeUndefined();
  });
});