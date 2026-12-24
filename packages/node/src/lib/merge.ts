import type { MergeFileListBuilderType } from './types/builder';

/** Merges `File[]`s into one `File[]`. */
export class MergeFileListBuilder implements MergeFileListBuilderType {
  private readonly files: File[] = [];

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
