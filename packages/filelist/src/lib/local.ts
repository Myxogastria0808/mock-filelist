import type { BlobFileSource, LocalFileSource } from './types/args';
import type { LocalFileBuilderType, LocalFileListBuilderType } from './types/builder';
import { blobFileSourceConverter, buildFile, buildFileList, localFileSourceConverter } from './types/helper';

/** Builds a `FileList` (or a `File[]`) from local files, `Blob`s and `File` objects. */
export class LocalFileListBuilder implements LocalFileListBuilderType {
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
   * Adds a file read from the local file system.
   *
   * @throws If the file cannot be read.
   */
  addFile(file: LocalFileSource): this {
    this.files.push(localFileSourceConverter(file));
    return this;
  }

  /**
   * Adds files read from the local file system.
   *
   * @throws If one of the files cannot be read.
   */
  addFiles(files: Iterable<LocalFileSource>): this {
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

  /** Creates a `FileList`. */
  build(): FileList {
    return buildFileList(this.files);
  }

  /** Creates a `File[]`. */
  buildFileArray(): File[] {
    return [...this.files];
  }
}

/**
 * Builds a single `File` from a local file, a `Blob` or a `File` object.
 *
 * The file added last is used.
 */
export class LocalFileBuilder implements LocalFileBuilderType {
  private file: File | undefined;

  /** Uses a file created from a `Blob`. */
  addBlob(blob: BlobFileSource): this {
    this.file = blobFileSourceConverter(blob);
    return this;
  }

  /**
   * Uses a file read from the local file system.
   *
   * @throws If the file cannot be read.
   */
  addFile(file: LocalFileSource): this {
    this.file = localFileSourceConverter(file);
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
