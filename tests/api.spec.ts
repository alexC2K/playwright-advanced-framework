import { test, expect } from '@playwright/test';
import { NetworkService } from '../services/network/network-service';
import { BaseNetworkRequest } from '../services/network/base-network-request';
import { NetworkRequestType } from '../services/network/network-request-type.enum';

test.describe('API Layer Tests', () => {
  let networkService: NetworkService;

  test.beforeEach(async ({ request }) => {
    networkService = new NetworkService(request);
  });

  test('GET request - Fetch posts', async () => {
    const request = new BaseNetworkRequest(
      NetworkRequestType.GET,
      '/posts',
    );

    const response = await networkService.sendRequest(request);
    expect(response.ok()).toBeTruthy();

    const responseBody = await response.json();
    expect(Array.isArray(responseBody)).toBeTruthy();
    expect(responseBody.length).toBeGreaterThan(0);
  });

  test('POST request - Create a new post', async () => {
    const requestData = JSON.stringify({
      title: 'foo',
      body: 'bar',
      userId: 1,
    });

    const request = new BaseNetworkRequest(
      NetworkRequestType.POST,
      '/posts',
      requestData,
      undefined,
      'application/json',
    );

    const response = await networkService.sendRequest(request);
    expect(response.ok()).toBeTruthy();

    const responseBody = await response.json();
    expect(responseBody.title).toBe('foo');
    expect(responseBody.body).toBe('bar');
    expect(responseBody.userId).toBe(1);
  });

  test('PUT request - Update a post', async () => {
    const requestData = JSON.stringify({
      id: 1,
      title: 'updated title',
      body: 'updated body',
      userId: 1,
    });

    const request = new BaseNetworkRequest(
      NetworkRequestType.PUT,
      '/posts/1',
      requestData,
      undefined,
      'application/json',
    );

    const response = await networkService.sendRequest(request);
    expect(response.ok()).toBeTruthy();

    const responseBody = await response.json();
    expect(responseBody.title).toBe('updated title');
    expect(responseBody.body).toBe('updated body');
  });

  test('DELETE request - Delete a post', async () => {
    const request = new BaseNetworkRequest(
      NetworkRequestType.DELETE,
      '/posts/1',
    );

    const response = await networkService.sendRequest(request);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
  });
});