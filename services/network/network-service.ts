import { APIRequestContext, APIResponse } from '@playwright/test';
import { INetworkService } from 'services/network/network-service.interface';
import { NetworkRequestType } from 'services/network/network-request-type.enum';
import { BaseNetworkRequest } from 'services/network/base-network-request';

export class NetworkService implements INetworkService {
  private readonly _requestContext: APIRequestContext;
  private _headers: Map<string, string>;

  public get requestContext() {
    return this._requestContext;
  }

  constructor(requestContext: APIRequestContext) {
    this._requestContext = requestContext;

    this._headers = new Map<string, string>();
  }

  public async sendRequest(networkRequest: BaseNetworkRequest): Promise<APIResponse> {
    const requestResponse = await this.getResponse(networkRequest);

    return requestResponse;
  }

  public addDefaultHeader(key: any, value: any): void {
    this._headers.set(key, value);
  }

  private async getResponse(networkRequest: BaseNetworkRequest): Promise<APIResponse> {
    const headersRequest: Map<string, string> = new Map<string, string>();

    // Combine all headers (first from base request, then from service).
    if (networkRequest.headers != undefined) {
      networkRequest.headers.forEach((value, key) => {
        headersRequest.set(key, value);
      });
    }

    if (this._headers.size > 0) {
      this._headers.forEach((value, key) => {
        headersRequest.set(key, value);
      });
    }

    // It needs to be an object.
    const headersObject: { [key: string]: string } = {};
    headersRequest.forEach((value, key) => {
      headersObject[key] = value;
    });

    const methodType = NetworkRequestType[networkRequest.type];
    const headers = {
      'Content-Type': networkRequest.contentType as string,
      ...headersObject,
    };

    const response = await this.requestContext.fetch(process.env.API_BASE_URL + `${networkRequest.route}`, {
      method: methodType,
      headers: headers,
      data: networkRequest.requestData,
    });

    return response;
  }
}
