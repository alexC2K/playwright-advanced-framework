import { MockData } from './mock-service.interface';

/**
 * Interface representing a mockable entity.
 * Any class implementing this interface should provide mock data for network requests.
 */
export interface IMockable {
  /**
   * Method to retrieve an array of mock data objects.
   * This method should return all the mock data that the implementing class is responsible for.
   *
   * @returns An array of MockData objects.
   */
  getMocks(): Array<MockData>;
}
