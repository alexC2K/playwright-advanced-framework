import { PathLike, PathOrFileDescriptor, WriteFileOptions, Mode, MakeDirectoryOptions, NoParamCallback } from 'fs';

/**
 * API representing a file system with basic file and directory operations.
 */
export interface IFileManager {
  /**
   * Writes data to a file, replacing the file if it already exists.
   *
   * @param file - The path to the file or file descriptor.
   * @param data - The data to write. Can be a string or a buffer.
   * @param options - Optional options for writing the file.
   */
  writeFile(file: PathOrFileDescriptor, data: string | NodeJS.ArrayBufferView, options?: WriteFileOptions): void;

  /**
   * Deletes a file.
   *
   * @param path - The path to the file to delete.
   * @param callback - A callback function that is called when the file is deleted or an error occurs.
   */
  deleteFile(path: PathLike, callback: NoParamCallback): void;

  /**
   * Creates a directory.
   *
   * @param path - The path to the directory to create.
   * @param options - Optional options for creating the directory. Can include mode and recursive options.
   */
  createDirectory(path: PathLike, options?: Mode | (MakeDirectoryOptions & { recursive?: false | undefined }) | null): void;

  /**
   * Checks if a file is present at the given path.
   *
   * @param path - The path to the file to check.
   * @returns {boolean} - True if the file is present, otherwise false.
   */
  isFilePresent(path: PathLike): boolean;
}
