---
sidebar_position: 1
---

# Getting Started

`mock-filelist` creates mock `File`, `FileList` and `File[]` objects for tests, for example to test a [zod](https://zod.dev/) schema of a file input with [Vitest](https://vitest.dev/).

A `FileList` has no public constructor, so it cannot be created directly. The builders of `mock-filelist` do it for you.

## Choose a package

| Package                                           | Environment                     | Creates                      | Reads                      |
| ------------------------------------------------- | ------------------------------- | ---------------------------- | -------------------------- |
| [@mock-filelist/filelist](./packages/filelist.md) | Node.js + happy-dom             | `File`, `FileList`, `File[]` | Local files, URLs, `Blob`s |
| [@mock-filelist/browser](./packages/browser.md)   | Browser, or Node.js + happy-dom | `File`, `FileList`, `File[]` | URLs, `Blob`s              |
| [@mock-filelist/node](./packages/node.md)         | Node.js                         | `File`, `File[]`             | Local files, URLs, `Blob`s |

If you are not sure, use `@mock-filelist/filelist`.

:::warning

`jsdom` is not supported. Use `happy-dom` for `@mock-filelist/filelist` and `@mock-filelist/browser`.

:::

## Example

Install the packages.

```bash
npm install --save-dev @mock-filelist/filelist happy-dom vitest
npm install zod
```

Run the tests in the `happy-dom` environment.

```typescript title="vitest.config.ts"
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'happy-dom',
  },
});
```

This is the schema to test.

```typescript title="image.ts"
import { z } from 'zod';

//Acceptable MIME types
const ACCEPT_MIME_TYPES: string[] = ['image/png', 'image/jpeg', 'image/webp'];
//Allowable file size
const MAX_SIZE: number = 1024 * 1024 * 100; //100MB

const imageSchema = z.object({
  image: z
    .custom<FileList>()
    .refine((files) => 0 < files.length, {
      message: 'Attachment of image files is required.',
    })
    .refine((files) => 0 < files.length && files.length < 2, {
      message: 'Only one image file can be attached.',
    })
    .refine((files) => Array.from(files).every((file) => file.size < MAX_SIZE), {
      message: 'Image files can be attached up to 100MB.',
    })
    .refine((files) => Array.from(files).every((file) => ACCEPT_MIME_TYPES.includes(file.type)), {
      message: 'You can attach jpeg, jpg, png, and webp image files.',
    }),
});

export { imageSchema };
export type ImageSchemaType = z.infer<typeof imageSchema>;
```

Create a mock `FileList` and validate it.

```typescript title="image.test.ts"
import { describe, expect, test } from 'vitest';
import { imageSchema, ImageSchemaType } from './image';
import { LocalFileListBuilder } from '@mock-filelist/filelist';

describe('Validation Test of imageSchema', () => {
  test.concurrent('Valid Value', async () => {
    const filelist: FileList = new LocalFileListBuilder()
      .addFile({ filePath: 'test_assets/sample.png', name: 'sample.png', mimeType: 'image/png' })
      .build();
    const validInput: ImageSchemaType = {
      image: filelist,
    };
    const result = imageSchema.safeParse(validInput);
    expect(result.success).toBe(true);
  });
});
```
