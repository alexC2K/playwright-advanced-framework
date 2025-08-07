import { ISessionData } from './session-data.interface';

/**
 * Interface defining the methods for managing session data.
 */
export interface ISessionManager {
  /**
   * Checks if the session storage functionality is enabled.
   * @returns {boolean} - True if this functionality is enabled, otherwise false.
   */
  isEnabled(): boolean;

  /**
   * Checks if the session is expired after a certain period of time.
   * @returns {boolean} - True if session is expired, otherwise false.
   */
  isSessionExpired(): boolean;

  /**
   * Checks if session storage is available.
   * @returns {boolean} - True if session storage is available, otherwise false.
   */
  isStorageStateAvailable(): boolean;

  /**
   * Saves the current browser context's storage state to a file.
   * @returns {Promise<void>} - A promise that resolves when the storage state is saved.
   */
  saveStorageState(): Promise<void>;

  /**
   * Saves the provided session data to a file.
   * @param {ISessionData} data - The session data to be saved.
   */
  saveSessionData(data: ISessionData): void;

  /**
   * Loads the session data from a file.
   * @returns {ISessionData | null} - The loaded session data, or null if no session data is available.
   */
  loadSessionData(): ISessionData | null;
}
