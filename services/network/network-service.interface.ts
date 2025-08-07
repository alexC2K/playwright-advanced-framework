import { APIResponse } from '@playwright/test';
import { BaseNetworkRequest } from 'services/network/base-network-request';

/**
 * API for managing network requests, including sending requests and adding headers.
 */
export interface INetworkService {
  /**
   * Sends a network request and expects an API response.
   * @param networkRequest - The request object containing the details of the request to be sent.
   * @returns A promise that resolves to the API response.
   */
  sendRequest(networkRequest: BaseNetworkRequest): Promise<APIResponse>;

  /**
   * Adds a default header to be included in all future network requests.
   * @param key - The name of the header.
   * @param value - The value of the header.
   */
  addDefaultHeader(key: string, value: string): void;
}
