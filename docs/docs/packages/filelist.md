---
sidebar_position: 1
---

# @mock-filelist/filelist

This package is a mock generator of File, FileList and File[] objects. It reads local files and files on the Internet in Node.js with `happy-dom`.

## Installation

```bash
npm install --save-dev @mock-filelist/filelist happy-dom
```

`FileList` and `DataTransfer` do not exist in Node.js, so run your tests in the `happy-dom` environment.

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'happy-dom',
  },
});
```

## Local files

Relative paths are resolved from the current working directory.

```typescript
import { LocalFileBuilder, LocalFileListBuilder } from '@mock-filelist/filelist';

// File
const file: File = new LocalFileBuilder()
  .addFile({ filePath: 'test_assets/sample.png', name: 'sample.png', mimeType: 'image/png' })
  .build();

const builder = new LocalFileListBuilder()
  .addFile({ filePath: 'test_assets/sample.png', name: 'sample.png', mimeType: 'image/png' })
  .addBlob({ blob: new Blob(['Hello, World!']), name: 'hello.txt', mimeType: 'text/plain' })
  .addFileObject(file);

// FileList
const fileList: FileList = builder.build();
// File[]
const files: File[] = builder.buildFileArray();
```

## Files on the Internet

The requests start when `addFile()` or `addFiles()` is called. Only the build methods are asynchronous.
If a request fails, the promise returned by the build method is rejected.

```typescript
import { RemoteFileBuilder, RemoteFileListBuilder } from '@mock-filelist/filelist';

// File
const file: File = await new RemoteFileBuilder()
  .addFile({ url: 'https://example.com/sample.png', name: 'sample.png', mimeType: 'image/png' })
  .build();

// FileList
const fileList: FileList = await new RemoteFileListBuilder()
  .addFiles([
    { url: 'https://example.com/1.png', name: '1.png', mimeType: 'image/png' },
    { url: 'https://example.com/2.png', name: '2.png', mimeType: 'image/png' },
  ])
  .build();
```

## Merging

```typescript
import { MergeFileListBuilder } from '@mock-filelist/filelist';

// Accepts FileList, File[] and any other iterable of File
const merged: FileList = new MergeFileListBuilder().addFileObjects(fileList).addFileObjects(files).build();
```

## API

| Class                   | `build()`           | `buildFileArray()` |
| ----------------------- | ------------------- | ------------------ |
| `LocalFileBuilder`      | `File`              | -                  |
| `LocalFileListBuilder`  | `FileList`          | `File[]`           |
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

- [npm](https://www.npmjs.com/package/@mock-filelist/filelist)
- [API reference (TypeDoc)](pathname:///filelist/)
- [Example project](https://github.com/Myxogastria0808/mock-filelist/tree/main/examples/filelist)
- [Test result](pathname:///filelist/vitest/) / [Test coverage](pathname:///filelist/coverage/)
