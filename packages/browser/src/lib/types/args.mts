/** Properties shared by every file source. */
export type FileSourceBase = {
  /** MIME type of the generated `File` (e.g. `image/png`). */
  mimeType: string;
  /** File name of the generated `File` (e.g. `sample.png`). */
  name: string;
};

/** Source which creates a `File` from a `Blob`. */
export type BlobFileSource = FileSourceBase & {
  /** Content of the generated `File`. */
  blob: Blob;
};

/** Source which creates a `File` from a URL. */
export type RemoteFileSource = FileSourceBase & {
  /** URL of the file. It is requested with `fetch`. */
  url: string;
};
