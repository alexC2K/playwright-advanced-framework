import { PathOrFileDescriptor, WriteFileOptions, PathLike, NoParamCallback, Mode, MakeDirectoryOptions } from 'fs';
import { IFileManager } from './file-manager.interface';
import fs from 'fs';

export class FileManager implements IFileManager {
  public writeFile(file: PathOrFileDescriptor, data: string | NodeJS.ArrayBufferView, options?: WriteFileOptions): void {
    fs.writeFileSync(file, data, options);
  }

  public deleteFile(path: PathLike, callback: NoParamCallback): void {
    fs.rm(path, callback);
  }

  public createDirectory(path: PathLike, options?: Mode | (MakeDirectoryOptions & { recursive?: false | undefined }) | null): void {
    if (fs.existsSync(path)) {
      return;
    }

    fs.mkdirSync(path, options);
  }

  public isFilePresent(path: PathLike): boolean {
    return fs.existsSync(path);
  }
}
