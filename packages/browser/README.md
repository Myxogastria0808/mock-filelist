# @mock-filelist/browser

[![Test](https://github.com/Myxogastria0808/mock-filelist/actions/workflows/browser-test.yaml/badge.svg)](https://github.com/Myxogastria0808/mock-filelist/actions/workflows/browser-test.yaml)
[![Docs](https://github.com/Myxogastria0808/mock-filelist/actions/workflows/docs.yaml/badge.svg)](https://github.com/Myxogastria0808/mock-filelist/actions/workflows/docs.yaml)
[![NPM Version](https://img.shields.io/npm/v/@mock-filelist/browser.svg)](https://www.npmjs.com/package/@mock-filelist/browser)
[![GitHub Release](https://img.shields.io/github/v/release/Myxogastria0808/mock-filelist?filter=%40mock-filelist%2Fbrowser%40*)](https://github.com/Myxogastria0808/mock-filelist/releases?q=%22%40mock-filelist%2Fbrowser%22)
![NPM Type Definitions](https://img.shields.io/npm/types/@mock-filelist/browser)
[![Download NPM](https://img.shields.io/npm/dm/@mock-filelist/browser.svg?style=flat)](https://www.npmjs.com/package/@mock-filelist/browser)
[![NPM Downloads All Time](https://badgen.net/npm/dt/@mock-filelist/browser?label=downloads%20all%20time&color=cyan)](https://www.npmjs.com/package/@mock-filelist/browser)
![GitHub License](https://img.shields.io/github/license/Myxogastria0808/mock-filelist)
![Vitest](https://img.shields.io/badge/-vitest-6e9f18?style=flat&logo=vitest&logoColor=ffffff)
![Typedoc](https://img.shields.io/badge/docs-typedoc-blue?style=flat-square&logo=typescript&logoColor=white)
[![RenovateBot](https://img.shields.io/badge/RenovateBot-1A1F6C?logo=renovate&logoColor=fff)](#)

This package is a mock generator of File, FileList and File[] objects for ES Modules users. It works in browsers and in Node.js with `happy-dom`.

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
            <td><a href="https://www.npmjs.com/package/@mock-filelist/filelist/">@mock-filelist/filelist</a></td>
            <td>Node + happy-dom</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td><strong>@mock-filelist/browser</strong></td>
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

### Files on the Internet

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

> [!NOTE]
> In a browser, the server of the file has to allow the request with CORS headers.

### Merging

```typescript
import { MergeFileListBuilder } from '@mock-filelist/browser';

// Accepts FileList, File[] and any other iterable of File
const merged: FileList = new MergeFileListBuilder().addFileObjects(fileList).addFileObjects(files).build();
```

### API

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

## HTML Documentation

https://myxogastria0808.github.io/mock-filelist/browser/

## Example (React + Vitest + **happy-dom**)

https://github.com/Myxogastria0808/mock-filelist/blob/main/examples/browser/

## Test Coverage Generated by @vitest/coverage-v8

https://myxogastria0808.github.io/mock-filelist/browser/coverage/

## Test Result Generated by @vitest/ui

https://myxogastria0808.github.io/mock-filelist/browser/vitest/
