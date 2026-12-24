import type { BlobFileSource, LocalFileSource, RemoteFileSource } from './args';

export type LocalFileArrayBuilderType = {
  addBlob(file: BlobFileSource): LocalFileArrayBuilderType;
  addBlobs(files: Iterable<BlobFileSource>): LocalFileArrayBuilderType;
  addFile(file: LocalFileSource): LocalFileArrayBuilderType;
  addFiles(files: Iterable<LocalFileSource>): LocalFileArrayBuilderType;
  addFileObject(file: File): LocalFileArrayBuilderType;
  addFileObjects(files: Iterable<File>): LocalFileArrayBuilderType;
  build(): File[];
};

export type RemoteFileArrayBuilderType = {
  addBlob(file: BlobFileSource): RemoteFileArrayBuilderType;
  addBlobs(files: Iterable<BlobFileSource>): RemoteFileArrayBuilderType;
  addFile(file: RemoteFileSource): Promise<RemoteFileArrayBuilderType>;
  addFiles(files: Iterable<RemoteFileSource>): Promise<RemoteFileArrayBuilderType>;
  addFileObject(file: File): RemoteFileArrayBuilderType;
  addFileObjects(files: Iterable<File>): RemoteFileArrayBuilderType;
  build(): File[];
};

export type LocalFileBuilderType = {
  addBlob(file: BlobFileSource): LocalFileBuilderType;
  addFile(file: LocalFileSource): LocalFileBuilderType;
  addFileObject(file: File): LocalFileBuilderType;
  build(): File;
};

export type RemoteFileBuilderType = {
  addBlob(file: BlobFileSource): RemoteFileBuilderType;
  addFile(file: RemoteFileSource): Promise<RemoteFileBuilderType>;
  addFileObject(file: File): RemoteFileBuilderType;
  build(): File;
};

export type MergeFileListBuilderType = {
  addFileObjects(files: Iterable<File>): MergeFileListBuilderType;
  build(): File[];
};
