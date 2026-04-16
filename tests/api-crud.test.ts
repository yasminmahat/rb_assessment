import { test, expect } from '@playwright/test';
const BASE_URL = 'https://jsonplaceholder.typicode.com';

const testData = {
  title: 'this is title test',
  body: 'this is a body test',
  userId: 1,
};

const testDataUpdated = {
  title: 'this is the updated title test',
  body: 'this is the updated body test',
  userId: 1,
};

const EXISTING_POST_ID = 1;

test.describe.serial('JSONPlaceholder API CRUD Operations', () => {
  let createdPostId: number;

  test('Create POST request and verify response', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/posts`, {
      data: testData,
    });

    expect(response.status()).toBe(201);

    const createdPost = await response.json();
    expect(createdPost).toHaveProperty('id');
    expect(createdPost).toHaveProperty('title', testData.title);
    expect(createdPost).toHaveProperty('body', testData.body);
    expect(createdPost).toHaveProperty('userId', testData.userId);

    createdPostId = createdPost.id;
    expect(typeof createdPostId).toBe('number');
    expect(createdPostId).toBeGreaterThan(0);
  });

  test('GET request returns a valid existing post', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/${EXISTING_POST_ID}`);
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('id', EXISTING_POST_ID);
    expect(responseBody).toHaveProperty('title');
    expect(responseBody).toHaveProperty('body');
    expect(responseBody).toHaveProperty('userId');
  });

  test('PUT request returns updated payload for an existing post', async ({ request }) => {
    const response = await request.put(`${BASE_URL}/posts/${EXISTING_POST_ID}`, {
      data: testDataUpdated,
    });

    expect(response.status()).toBe(200);

    const updatedPost = await response.json();
    expect(updatedPost).toHaveProperty('id', EXISTING_POST_ID);
    expect(updatedPost).toHaveProperty('title', testDataUpdated.title);
    expect(updatedPost).toHaveProperty('body', testDataUpdated.body);
    expect(updatedPost).toHaveProperty('userId', testDataUpdated.userId);
    expect(updatedPost.title).not.toEqual(testData.title);
    expect(updatedPost.body).not.toEqual(testData.body);
  });

  test('GET request after update returns a valid post object', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/${EXISTING_POST_ID}`);
    expect(response.status()).toBe(200);

    const finalPost = await response.json();
    expect(finalPost).toHaveProperty('id', EXISTING_POST_ID);
    expect(finalPost).toHaveProperty('title');
    expect(finalPost).toHaveProperty('body');
    expect(finalPost).toHaveProperty('userId');
  });

  test('DELETE request returns an empty response body', async ({ request }) => {
    const response = await request.delete(`${BASE_URL}/posts/${EXISTING_POST_ID}`);
    expect(response.status()).toBe(200);

    const responseBody = await response.text();
    expect(['', '{}']).toContain(responseBody.trim());
  });

  test('GET request with invalid post ID returns either 200 or 404 and empty content', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/9999`);
    expect([200, 404]).toContain(response.status());

    const responseBody = await response.text();
    expect(['', '{}']).toContain(responseBody.trim());
  });

  test('PUT request for invalid post ID returns a valid HTTP status', async ({ request }) => {
    const updateResponse = await request.put(`${BASE_URL}/posts/9999`, {
      data: { title: 'Updated Title' },
    });
    expect([200, 404, 500]).toContain(updateResponse.status());
  });

  test('DELETE request for invalid post ID returns a valid HTTP status', async ({ request }) => {
    const deleteResponse = await request.delete(`${BASE_URL}/posts/9999`);
    expect([200, 404, 500]).toContain(deleteResponse.status());
  });

  test('POST request with new post data returns a created post', async ({ request }) => {
    const newPostData = {
      title: 'New Post Title',
      body: 'New Post Body',
    };
    const response = await request.post(`${BASE_URL}/posts`, {
      data: newPostData,
    });
    expect(response.status()).toBe(201);

    const createdPost = await response.json();
    expect(createdPost).toHaveProperty('title', newPostData.title);
    expect(createdPost).toHaveProperty('body', newPostData.body);
    expect(createdPost).toHaveProperty('id');
    expect(Number(createdPost.id)).toBeGreaterThan(0);
  });

  test('POST request validates response headers and structure', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/posts`, {
      data: testData,
    });

    const headers = response.headers();
    expect(headers).toHaveProperty('content-type');
    expect(headers['content-type']).toContain('application/json');
    expect(headers).toHaveProperty('date');
    if (headers['server']) {
      expect(headers['server']).toBeTruthy();
    }

    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('title');
    expect(responseBody).toHaveProperty('body');
    expect(responseBody).toHaveProperty('userId');
  });
});
