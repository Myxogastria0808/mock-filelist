# @mock-filelist/filelist

[![Test](https://github.com/Myxogastria0808/mock-filelist/actions/workflows/filelist-test.yaml/badge.svg)](https://github.com/Myxogastria0808/mock-filelist/actions/workflows/filelist-test.yaml)
[![Docs](https://github.com/Myxogastria0808/mock-filelist/actions/workflows/docs.yaml/badge.svg)](https://github.com/Myxogastria0808/mock-filelist/actions/workflows/docs.yaml)
[![NPM Version](https://img.shields.io/npm/v/@mock-filelist/filelist.svg)](https://www.npmjs.com/package/@mock-filelist/filelist)
[![GitHub Release](https://img.shields.io/github/v/release/Myxogastria0808/mock-filelist?filter=%40mock-filelist%2Ffilelist%40*)](https://github.com/Myxogastria0808/mock-filelist/releases?q=%22%40mock-filelist%2Ffilelist%22)
![NPM Type Definitions](https://img.shields.io/npm/types/@mock-filelist/filelist)
[![Download NPM](https://img.shields.io/npm/dm/@mock-filelist/filelist.svg?style=flat)](https://www.npmjs.com/package/@mock-filelist/filelist)
[![NPM Downloads All Time](https://badgen.net/npm/dt/@mock-filelist/filelist?label=downloads%20all%20time&color=cyan)](https://www.npmjs.com/package/@mock-filelist/filelist)
![GitHub License](https://img.shields.io/github/license/Myxogastria0808/mock-filelist)
![Vitest](https://img.shields.io/badge/-vitest-6e9f18?style=flat&logo=vitest&logoColor=ffffff)
![Typedoc](https://img.shields.io/badge/docs-typedoc-blue?style=flat-square&logo=typescript&logoColor=white)
[![RenovateBot](https://img.shields.io/badge/RenovateBot-1A1F6C?logo=renovate&logoColor=fff)](#)

This package is a mock generator of File, FileList and File[] objects. It reads local files and files on the Internet in Node.js with `happy-dom`.

> [!IMPORTANT]
> Be sure to use the latest version. If you update from 0.0.1, see the breaking changes in [CHANGELOG.md](https://github.com/Myxogastria0808/mock-filelist/blob/main/CHANGELOG.md).

<table>
    <tbody>
        <tr>
            <th rowspan="2"></th>
            <th rowspan="2">Required Environment</th>
            <th colspan="3">Generatable Objects</th>
            <th colspan="2">Available Files</th>
        </tr>
        <tr>
            <th>File</th>
            <th>FileList</th>
            <th>File[]</th>
            <th>Local Files</th>
            <th>Files on the Internet</th>
        </tr>
        <tr>
            <td><strong>@mock-filelist/filelist</strong></td>
            <td>Node + happy-dom</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td><a href="https://www.npmjs.com/package/@mock-filelist/browser/">@mock-filelist/browser</a></td>
            <td>Browser<br/>or<br/>Node + happy-dom</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>❌</td>
            <td>✅</td>
        </tr>
        <tr>
            <td><a href="https://www.npmjs.com/package/@mock-filelist/node/">@mock-filelist/node</a></td>
            <td>Node</td>
            <td>✅</td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
    </tbody>
</table>

> [!WARNING]
> If you use `jsdom` instead of `happy-dom`, you **cannot** use `@mock-filelist/filelist` and `@mock-filelist/browser`.

## How to Use

### Installation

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

### Local files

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

### Files on the Internet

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

### Merging

```typescript
import { MergeFileListBuilder } from '@mock-filelist/filelist';

// Accepts FileList, File[] and any other iterable of File
const merged: FileList = new MergeFileListBuilder().addFileObjects(fileList).addFileObjects(files).build();
```

### API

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

## HTML Documentation

https://myxogastria0808.github.io/mock-filelist/filelist/

## Example (React + Vitest + **happy-dom**)

https://github.com/Myxogastria0808/mock-filelist/blob/main/examples/filelist/

## Test Coverage Generated by @vitest/coverage-v8

https://myxogastria0808.github.io/mock-filelist/filelist/coverage/

## Test Result Generated by @vitest/ui

https://myxogastria0808.github.io/mock-filelist/filelist/vitest/
