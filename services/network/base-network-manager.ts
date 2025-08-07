import { BaseNetworkRequest } from './base-network-request';
import { INetworkService } from './network-service.interface';

/**
 * Abstract class representing a base network manager.
 * This class provides a foundation for managing network requests.
 */
export abstract class BaseNetworkManager {
  protected networkService: INetworkService;
  protected request!: BaseNetworkRequest;

  constructor(networkService: INetworkService) {
    this.networkService = networkService;
  }
}
