import { readFileSync } from 'fs';
import type { BlobFileSource, LocalFileSource, RemoteFileSource } from './args';

/* Build Helper Function */
export const buildFile = (file: File | undefined): File => {
  if (typeof file === 'undefined') {
    throw new Error('File is not defined.');
  }
  return file;
};

export const buildFileList = (files: Iterable<File>): FileList => {
  const dataTransfer = new DataTransfer();
  for (const file of files) {
    dataTransfer.items.add(file);
  }
  return dataTransfer.files;
};

/* Blob Helper Function */
export const blobFileSourceConverter = (source: BlobFileSource): File =>
  new File([source.blob], source.name, { type: source.mimeType });

/* Local Class Helper Function */
export const localFileSourceConverter = (source: LocalFileSource): File =>
  new File([readFileSync(source.filePath)], source.name, { type: source.mimeType });

/* Remote Class Helper Function */
export const remoteFileSourceConverter = async (source: RemoteFileSource): Promise<File> => {
  const response = await fetch(source.url);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch url: ${source.url}, status: ${response.status}, statusText: ${response.statusText}.`
    );
  }
  return new File([await response.blob()], source.name, { type: source.mimeType });
};

/**
 * Starts fetching immediately, but defers the error until the builder is built.
 *
 * Without the no-op handler, a request which fails before `build()` is called (or whose result is
 * replaced by a later `add*()` call) would be reported as an unhandled rejection and crash Node.js.
 * The returned promise still rejects for whoever awaits it.
 */
export const startRemoteFile = (source: RemoteFileSource): Promise<File> => {
  const file = remoteFileSourceConverter(source);
  file.catch(() => {});
  return file;
};
