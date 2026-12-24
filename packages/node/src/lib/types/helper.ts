import { readFileSync } from 'fs';
import type { BlobFileSource, LocalFileSource, RemoteFileSource } from './args';

/* Build Helper Function */
export const buildFile = (file: File | undefined): File => {
  if (typeof file === 'undefined') {
    throw new Error('File is not defined.');
  }
  return file;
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
