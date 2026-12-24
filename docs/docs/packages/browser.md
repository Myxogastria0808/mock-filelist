---
sidebar_position: 2
---

# @mock-filelist/browser

This package is a mock generator of File, FileList and File[] objects for ES Modules users. It works in browsers and in Node.js with `happy-dom`.

## Installation

```bash
npm install --save-dev @mock-filelist/browser
```

This package is ES Modules only. To use it in Node.js, install `happy-dom` and run your tests in its environment.

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'happy-dom',
  },
});
```

## Files on the Internet

The requests start when `addFile()` or `addFiles()` is called. Only the build methods are asynchronous.
If a request fails, the promise returned by the build method is rejected.

```typescript
import { RemoteFileBuilder, RemoteFileListBuilder } from '@mock-filelist/browser';

// File
const file: File = await new RemoteFileBuilder()
  .addFile({ url: 'https://example.com/sample.png', name: 'sample.png', mimeType: 'image/png' })
  .build();

const builder = new RemoteFileListBuilder()
  .addFile({ url: 'https://example.com/sample.png', name: 'sample.png', mimeType: 'image/png' })
  .addBlob({ blob: new Blob(['Hello, World!']), name: 'hello.txt', mimeType: 'text/plain' })
  .addFileObject(file);

// FileList
const fileList: FileList = await builder.build();
// File[]
const files: File[] = await builder.buildFileArray();
```

:::note

In a browser, the server of the file has to allow the request with CORS headers.

:::

## Merging

```typescript
import { MergeFileListBuilder } from '@mock-filelist/browser';

// Accepts FileList, File[] and any other iterable of File
const merged: FileList = new MergeFileListBuilder().addFileObjects(fileList).addFileObjects(files).build();
```

## API

| Class                   | `build()`           | `buildFileArray()` |
| ----------------------- | ------------------- | ------------------ |
| `RemoteFileBuilder`     | `Promise<File>`     | -                  |
| `RemoteFileListBuilder` | `Promise<FileList>` | `Promise<File[]>`  |
| `MergeFileListBuilder`  | `FileList`          | `File[]`           |

| Method                                          | Description                                                   |
| ----------------------------------------------- | ------------------------------------------------------------- |
| `addFile(source)` / `addFiles(sources)`         | Add local files (`filePath`) or files on the Internet (`url`) |
| `addBlob(source)` / `addBlobs(sources)`         | Add files created from `Blob`s (`blob`)                       |
| `addFileObject(file)` / `addFileObjects(files)` | Add existing `File` objects                                   |

Every source also has a `name` and a `mimeType`.
The builders of a single `File` only have the singular methods and use the file added last; `build()` throws if no file has been added.
`MergeFileListBuilder` only has `addFileObjects()`.

## Links

- [npm](https://www.npmjs.com/package/@mock-filelist/browser)
- [API reference (TypeDoc)](pathname:///browser/)
- [Example project](https://github.com/Myxogastria0808/mock-filelist/tree/main/examples/browser)
- [Test result](pathname:///browser/vitest/) / [Test coverage](pathname:///browser/coverage/)
