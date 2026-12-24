# Changelog

Notable changes of `@mock-filelist/filelist`, `@mock-filelist/browser` and `@mock-filelist/node`.
Automated patch releases are listed only in the [GitHub Releases](https://github.com/Myxogastria0808/mock-filelist/releases).

## 0.1.0

### Breaking changes

**`@mock-filelist/filelist` and `@mock-filelist/browser`**: the remote builders can be chained without intermediate `await`s. `addFile()` and `addFiles()` are now synchronous, and `build()` and `buildFileArray()` return a promise. `@mock-filelist/node` is not affected.

```typescript
// 0.0.1
const fileList = (await new RemoteFileListBuilder().addFile(source)).build();

// 0.1.0
const fileList = await new RemoteFileListBuilder().addFile(source).build();
```

A failed request now rejects the promise returned by `build()` or `buildFileArray()` instead of the one returned by `addFile()`.

### Changes

- The packages have no runtime dependencies any more (`typescript` was installed unnecessarily).
- `addBlobs()`, `addFiles()` and `addFileObjects()` accept any iterable.
- `@mock-filelist/node`: `addFiles()` of `RemoteFileArrayBuilder` fetches in parallel, and adds no file if one of the requests fails.
- The public API has documentation comments.

### Fixes

- The arrays returned by the builders no longer change when the builder is used again.
- `@mock-filelist/filelist` and `@mock-filelist/node`: ES Modules users get the type definitions for ES Modules.

## 0.0.1

- First release
