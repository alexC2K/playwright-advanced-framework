import { BrowserContext } from '@playwright/test';
import { ISessionManager } from './session-manager.interface';
import { ISessionData } from './session-data.interface';
import fs from 'fs';
import { IFileManager } from '../file/file-manager.interface';
import { UserRoles } from './user-roles.enum';

export class SessionManager implements ISessionManager {
  private readonly _directoryPath: string = './auth';
  private readonly _expiredDuration: number = 1000 * 60 * 60 * 1; // 1 hour
  private readonly _context: BrowserContext;
  private readonly _fileSystem: IFileManager;
  private readonly _currentRole: UserRoles;
  private _data!: ISessionData;

  /**
   * Getter for the session data.
   *
   * @returns The session data.
   */
  public get data() {
    return this._data;
  }

  /**
   * Getter for the session data file path.
   *
   * @returns The file path for the session data.
   */
  public get sessionDataFilePath() {
    return this.getSessionDataFilePath();
  }

  /**
   * Getter for the storage state file path.
   *
   * @returns The file path for the storage state.
   */
  public get storageStateFilePath() {
    return this.getStorageStateFilePath();
  }

  constructor(context: BrowserContext, fileSystem: IFileManager, role: UserRoles) {
    this._context = context;
    this._fileSystem = fileSystem;
    this._currentRole = role;

    this._fileSystem.createDirectory(this._directoryPath);
  }

  public isSessionExpired(): boolean {
    if (!this.isEnabled() || !this._data || !this.data.lastRenewed) {
      return true;
    }

    const currentTime = Date.now();
    return currentTime - this._data.lastRenewed > this._expiredDuration;
  }

  public isEnabled(): boolean {
    return process.env.USE_SESSION_STORAGE === '1';
  }

  public isStorageStateAvailable(): boolean {
    const path = this.getStorageStateFilePath();
    return this._fileSystem.isFilePresent(path) && !this.isSessionExpired() && this.isEnabled();
  }

  public async saveStorageState(): Promise<void> {
    if (!this.isEnabled()) {
      return;
    }

    const path = this.getStorageStateFilePath();
    await this._context.storageState({ path: path });
  }

  public saveSessionData(data: ISessionData): void {
    if (!this.isEnabled()) {
      return;
    }

    const path = this.getSessionDataFilePath();
    this._fileSystem.writeFile(path, JSON.stringify(data, null, 2));
  }

  public loadSessionData(): ISessionData | null {
    if (!this.isEnabled()) {
      return null;
    }

    const path = this.getSessionDataFilePath();
    if (this._fileSystem.isFilePresent(path)) {
      this._data = JSON.parse(fs.readFileSync(path, 'utf8')) as ISessionData;
    }

    return this._data;
  }

  private getStorageStateFilePath(): string {
    return `${this._directoryPath}/storageState_${this._currentRole}.json`;
  }

  private getSessionDataFilePath(): string {
    return `${this._directoryPath}/sessionData_${this._currentRole}.json`;
  }
}
