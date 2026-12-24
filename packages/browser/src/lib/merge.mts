import type { MergeFileListBuilderType } from './types/builder.mts';
import { buildFileList } from './types/helper.mts';

/** Merges `FileList`s and `File[]`s into one `FileList` (or one `File[]`). */
export class MergeFileListBuilder implements MergeFileListBuilderType {
  private readonly files: File[] = [];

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
