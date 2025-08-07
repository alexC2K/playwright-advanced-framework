import { Page } from '@playwright/test';
import { NetworkRequestType } from '../network/network-request-type.enum';

/**
 * Interface representing the structure of mock data.
 * This includes details necessary to mock a network request.
 */
export interface MockData {
  /**
   * The URL pattern to match for the mock.
   * This can include wildcards to match multiple URLs.
   */
  url: string;

  /**
   * The HTTP method to match for the mock (e.g., GET, POST).
   * This is optional; if not provided, the mock will match any method.
   */
  method?: NetworkRequestType;

  /**
   * The HTTP status code to return for the mock response.
   */
  status: number;

  /**
   * The content type of the mock response.
   * This is used to set the Content-Type header in the response.
   */
  contentType: string;

  /**
   * The body of the mock response.
   * This can be any valid JSON object or string.
   */
  body: any;
}

/**
 * API responsible for registering and applying mocks.
 */
export interface IMockService {
  /**
   * Registers a mock data object.
   * This method adds the mock data to the list of registered mocks.
   *
   * @param mockData - The mock data object to register.
   */
  registerMock(mockData: MockData): void;

  /**
   * Applies all registered mocks to a page.
   * This method sets up request interception and fulfills requests with the registered mock data.
   *
   * @param page - The page to apply the mocks to.
   * @returns A promise that resolves when the mocks have been applied.
   */
  applyMocks(page: Page): Promise<void>;

  /**
   * Enables a specific mock by URL.
   *
   * @param url - The URL pattern of the mock to enable.
   */
  enableMock(url: string): void;

  /**
   * Disables a specific mock by URL.
   *
   * @param url - The URL pattern of the mock to disable.
   */
  disableMock(url: string): void;
}
