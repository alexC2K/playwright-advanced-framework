import { NetworkRequestType } from 'services/network/network-request-type.enum';

/**
 * Class representing a network request.
 * This class provides a structure for creating and managing network requests.
 */
export class BaseNetworkRequest {
  private readonly _type: NetworkRequestType;
  private readonly _route: string;
  private readonly _requestData?: string;
  private readonly _contentType?: string;
  private _headers?: Map<string, string>;

  /**
   * Getter for the request type.
   *
   * @returns The type of the network request.
   */
  public get type() {
    return this._type;
  }

  /**
   * Getter for the request route.
   *
   * @returns The route of the network request.
   */
  public get route() {
    return this._route;
  }

  /**
   * Getter for the request data.
   *
   * @returns The data to be sent with the network request, if any.
   */
  public get requestData() {
    return this._requestData;
  }

  /**
   * Getter for the content type of the request.
   *
   * @returns The content type of the network request.
   */
  public get contentType() {
    return this._contentType;
  }

  /**
   * Getter for the headers of the request.
   *
   * @returns The headers of the network request, if any.
   */
  public get headers() {
    return this._headers;
  }

  constructor(
    type: NetworkRequestType,
    route: string,
    requestData?: string,
    headers?: Map<string, string>,
    contentType: string = 'application/json',
  ) {
    this._type = type;
    this._route = route;
    this._requestData = requestData;
    this._headers = headers;
    this._contentType = contentType;
  }

  /**
   * Adds a header to the network request.
   *
   * @param key - The key of the header to be added.
   * @param value - The value of the header to be added.
   * @returns A promise that resolves when the header is added.
   */
  public async addHeader(key: any, value: any): Promise<void> {
    if (this._headers == null) {
      this._headers = new Map<string, string>();
    }

    if (key in this._headers) {
      console.warn(`Key ${key} already exists in header, overriding the value.`);
    }

    this._headers.set(key, value);
  }
}
