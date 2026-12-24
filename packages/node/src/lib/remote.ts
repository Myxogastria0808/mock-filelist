import type { BlobFileSource, RemoteFileSource } from './types/args';
import type { RemoteFileBuilderType, RemoteFileArrayBuilderType } from './types/builder';
import { blobFileSourceConverter, buildFile, remoteFileSourceConverter } from './types/helper';

/** Builds a `File[]` from files on the Internet, `Blob`s and `File` objects. */
export class RemoteFileArrayBuilder implements RemoteFileArrayBuilderType {
  private readonly files: File[] = [];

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

  /**
   * Fetches a file from a URL and adds it. Await this method before chaining.
   *
   * @throws If the response status is not OK.
   */
  async addFile(file: RemoteFileSource): Promise<this> {
    this.files.push(await remoteFileSourceConverter(file));
    return this;
  }

  /**
   * Fetches files from URLs in parallel and adds them in the given order. Await this method before chaining.
   *
   * @throws If one of the response statuses is not OK. No file is added in that case.
   */
  async addFiles(files: Iterable<RemoteFileSource>): Promise<this> {
    this.files.push(...(await Promise.all(Array.from(files, remoteFileSourceConverter))));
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

  /** Creates a `File[]`. */
  build(): File[] {
    return [...this.files];
  }
}

/**
 * Builds a single `File` from a file on the Internet, a `Blob` or a `File` object.
 *
 * The file added last is used.
 */
export class RemoteFileBuilder implements RemoteFileBuilderType {
  private file: File | undefined;

  /** Uses a file created from a `Blob`. */
  addBlob(blob: BlobFileSource): this {
    this.file = blobFileSourceConverter(blob);
    return this;
  }

  /**
   * Fetches a file from a URL and uses it. Await this method before chaining.
   *
   * @throws If the response status is not OK.
   */
  async addFile(file: RemoteFileSource): Promise<this> {
    this.file = await remoteFileSourceConverter(file);
    return this;
  }

  /** Uses an existing `File` object. */
  addFileObject(file: File): this {
    this.file = file;
    return this;
  }

  /**
   * Returns the `File`.
   *
   * @throws If no file has been added.
   */
  build(): File {
    return buildFile(this.file);
  }
}
