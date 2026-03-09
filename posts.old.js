const axios = require('axios');

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

api.interceptors.request.use((request) => {
  console.log('REQUEST:', request.method.toUpperCase(), request.url);
  return request;
});

api.interceptors.response.use((response) => {
  console.log('RESPONSE:', response.status, response.config.url);
  return response;
});

test('Get all posts and verify number', async () => {
  const response = await api.get('/posts');

  expect(response.status).toBe(200);
  expect(response.data.length).toBe(100);
});

test('Get first post and verify data', async () => {
  const response = await api.get('/posts/1');

  expect(response.status).toBe(200);
  expect(response.data.userId).toBe(1);
  expect(response.data.id).toBe(1);
  expect(response.data).toHaveProperty('title');
  expect(response.data).toHaveProperty('body');
});

test('Get not existing post', async () => {
  const response = await api.get('/posts/3000', {
    validateStatus: () => true,
  });

  expect(response.status).toBe(404);
});

test('Create new post and verify response', async () => {
  const requestBody = {
    title: 'My new post',
    body: 'This is a test body',
    userId: 1,
  };

  const response = await api.post('/posts', requestBody);

  expect(response.status).toBe(201);
  expect(response.data.title).toBe(requestBody.title);
  expect(response.data.body).toBe(requestBody.body);
  expect(response.data.userId).toBe(requestBody.userId);
  expect(response.data).toHaveProperty('id');
});

test('Create another post and verify response', async () => {
  const requestBody = {
    title: 'Second post',
    body: 'Another test body',
    userId: 5,
  };

  const response = await api.post('/posts', requestBody);

  expect(response.status).toBe(201);
  expect(response.data.title).toBe(requestBody.title);
  expect(response.data.body).toBe(requestBody.body);
  expect(response.data.userId).toBe(requestBody.userId);
  expect(response.data).toHaveProperty('id');
});

test('Get comments for post and verify structure', async () => {
  const response = await api.get('/posts/1/comments');

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBe(true);
  expect(response.data.length).toBeGreaterThan(0);

  expect(response.data[0]).toHaveProperty('postId');
  expect(response.data[0]).toHaveProperty('id');
  expect(response.data[0]).toHaveProperty('name');
  expect(response.data[0]).toHaveProperty('email');
  expect(response.data[0]).toHaveProperty('body');
});

test('Get users and verify data', async () => {
  const response = await api.get('/users');

  expect(response.status).toBe(200);
  expect(response.data.length).toBe(10);

  expect(response.data[0]).toHaveProperty('id');
  expect(response.data[0]).toHaveProperty('name');
  expect(response.data[0]).toHaveProperty('username');
  expect(response.data[0]).toHaveProperty('email');
});