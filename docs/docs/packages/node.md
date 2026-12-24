---
sidebar_position: 3
---

# @mock-filelist/node

This package is a mock generator of File and File[] objects for Node.js users. It needs no DOM.

## Installation

```bash
npm install --save-dev @mock-filelist/node
```

This package needs no DOM. It supports both ES Modules and CommonJS, and creates `File[]` instead of `FileList`.

## Local files

Relative paths are resolved from the current working directory.

```typescript
import { LocalFileArrayBuilder, LocalFileBuilder } from '@mock-filelist/node';

// File
const file: File = new LocalFileBuilder()
  .addFile({ filePath: 'test_assets/sample.png', name: 'sample.png', mimeType: 'image/png' })
  .build();

// File[]
const files: File[] = new LocalFileArrayBuilder()
  .addFile({ filePath: 'test_assets/sample.png', name: 'sample.png', mimeType: 'image/png' })
  .addBlob({ blob: new Blob(['Hello, World!']), name: 'hello.txt', mimeType: 'text/plain' })
  .addFileObject(file)
  .build();
```

## Files on the Internet

:::info

Unlike the other two packages, `addFile()` and `addFiles()` of the remote builders are asynchronous and `build()` is synchronous.
Await `addFile()` before calling the next method. A failed request rejects the promise returned by `addFile()`.

:::

```typescript
import { RemoteFileArrayBuilder, RemoteFileBuilder } from '@mock-filelist/node';

// File
const fileBuilder = new RemoteFileBuilder();
await fileBuilder.addFile({ url: 'https://example.com/sample.png', name: 'sample.png', mimeType: 'image/png' });
const remoteFile: File = fileBuilder.build();

// File[]
const arrayBuilder = new RemoteFileArrayBuilder();
await arrayBuilder.addFiles([
  { url: 'https://example.com/1.png', name: '1.png', mimeType: 'image/png' },
  { url: 'https://example.com/2.png', name: '2.png', mimeType: 'image/png' },
]);
const remoteFiles: File[] = arrayBuilder.build();
```

## Merging

```typescript
import { MergeFileListBuilder } from '@mock-filelist/node';

const merged: File[] = new MergeFileListBuilder().addFileObjects(files).addFileObjects(remoteFiles).build();
```

## API

| Class                    | `addFile()`  | `build()` |
| ------------------------ | ------------ | --------- |
| `LocalFileBuilder`       | synchronous  | `File`    |
| `LocalFileArrayBuilder`  | synchronous  | `File[]`  |
| `RemoteFileBuilder`      | asynchronous | `File`    |
| `RemoteFileArrayBuilder` | asynchronous | `File[]`  |
| `MergeFileListBuilder`   | -            | `File[]`  |

| Method                                          | Description                                                   |
| ----------------------------------------------- | ------------------------------------------------------------- |
| `addFile(source)` / `addFiles(sources)`         | Add local files (`filePath`) or files on the Internet (`url`) |
| `addBlob(source)` / `addBlobs(sources)`         | Add files created from `Blob`s (`blob`)                       |
| `addFileObject(file)` / `addFileObjects(files)` | Add existing `File` objects                                   |

Every source also has a `name` and a `mimeType`.
The builders of a single `File` only have the singular methods and use the file added last; `build()` throws if no file has been added.
`MergeFileListBuilder` only has `addFileObjects()`.

## Links

- [npm](https://www.npmjs.com/package/@mock-filelist/node)
- [API reference (TypeDoc)](pathname:///node/)
- [Example project](https://github.com/Myxogastria0808/mock-filelist/tree/main/examples/node)
- [Test result](pathname:///node/vitest/) / [Test coverage](pathname:///node/coverage/)
