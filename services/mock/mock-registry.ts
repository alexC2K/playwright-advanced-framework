import { IMockable } from './mockable.interface';

/**
 * Class that maintains a registry of mockable classes.
 * Provides methods to register mockable classes and retrieve instances of all registered mockable classes.
 */
export class MockRegistry {
  private static _registry: Array<IMockable> = [];

  /**
   * Registers a mockable class by adding its constructor to the registry.
   *
   * @param mockable - The constructor of the mockable class to register.
   */
  public static register(mockable: IMockable) {
    this._registry.push(mockable);
  }

  /**
   * Retrieves instances of all registered mockable classes.
   *
   * @returns An array of instances of all registered mockable classes.
   */
  public static getMockables(): Array<IMockable> {
    return this._registry;
  }
}
