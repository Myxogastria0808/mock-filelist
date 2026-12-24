import type { BlobFileSource, RemoteFileSource } from './types/args.mts';
import type { RemoteFileBuilderType, RemoteFileListBuilderType } from './types/builder.mts';
import { blobFileSourceConverter, buildFile, buildFileList, startRemoteFile } from './types/helper.mts';

/** Builds a `FileList` (or a `File[]`) from files on the Internet, `Blob`s and `File` objects. */
export class RemoteFileListBuilder implements RemoteFileListBuilderType {
  private readonly files: (Promise<File> | File)[] = [];

  /** Adds a file created from a `Blob`. */
  addBlob(blob: BlobFileSource): this {
    this.files.push(blobFileSourceConverter(blob));
    return this;
  }

  /** Adds files created from `Blob`s. */
  addBlobs(blobs: Iterable<BlobFileSource>): this {
    for (const blob of blobs) {
      this.addBlob(blob);
    }
    return this;
  }

  /** Adds a file fetched from a URL. A failed request rejects the promise returned by the build method. */
  addFile(file: RemoteFileSource): this {
    this.files.push(startRemoteFile(file));
    return this;
  }

  /** Adds files fetched from URLs. A failed request rejects the promise returned by the build method. */
  addFiles(files: Iterable<RemoteFileSource>): this {
    for (const file of files) {
      this.addFile(file);
    }
    return this;
  }

  /** Adds an existing `File` object. */
  addFileObject(file: File): this {
    this.files.push(file);
    return this;
  }

  /** Adds existing `File` objects (`File[]`, `FileList` or any other iterable). */
  addFileObjects(files: Iterable<File>): this {
    this.files.push(...files);
    return this;
  }

  /** Waits for every request and creates a `FileList`. */
  async build(): Promise<FileList> {
    return buildFileList(await this.buildFileArray());
  }

  /** Waits for every request and creates a `File[]`. */
  buildFileArray(): Promise<File[]> {
    return Promise.all(this.files);
  }
}

/**
 * Builds a single `File` from a file on the Internet, a `Blob` or a `File` object.
 *
 * The file added last is used.
 */
export class RemoteFileBuilder implements RemoteFileBuilderType {
  private file: Promise<File> | File | undefined;

  /** Uses a file created from a `Blob`. */
  addBlob(blob: BlobFileSource): this {
    this.file = blobFileSourceConverter(blob);
    return this;
  }

  /** Uses a file fetched from a URL. A failed request rejects the promise returned by `build()`. */
  addFile(file: RemoteFileSource): this {
    this.file = startRemoteFile(file);
    return this;
  }

  /** Uses an existing `File` object. */
  addFileObject(file: File): this {
    this.file = file;
    return this;
  }

  /**
   * Waits for the request and returns the `File`.
   *
   * @throws If no file has been added.
   */
  async build(): Promise<File> {
    return buildFile(await this.file);
  }
}
