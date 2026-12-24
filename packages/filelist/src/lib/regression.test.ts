import { describe, expect, test } from 'vitest';
import { LocalFileListBuilder } from './local';
import { MergeFileListBuilder } from './merge';
import { RemoteFileBuilder, RemoteFileListBuilder } from './remote';

const url = (path: string) => `http://localhost:3000/api/${path}/`;
const source = (name: string, path = 'success') => ({ name, mimeType: 'text/plain', url: url(path) });
const file = (name: string) => new File([name], name, { type: 'text/plain' });

describe('generated files', () => {
  test('keep the name, the type, the content and the order', async () => {
    const files = await new RemoteFileListBuilder()
      .addBlob({ name: 'a.txt', mimeType: 'text/plain', blob: new Blob(['a']) })
      .addFiles([source('b.txt'), source('c.txt')])
      .addFileObject(file('d.txt'))
      .build();
    expect(Array.from(files, (f) => f.name)).toEqual(['a.txt', 'b.txt', 'c.txt', 'd.txt']);
    expect(Array.from(files, (f) => f.type)).toEqual(Array(4).fill('text/plain'));
    expect(await Promise.all(Array.from(files, (f) => f.text()))).toEqual([
      'a',
      'Hello, World!',
      'Hello, World!',
      'd.txt',
    ]);
  });
});

describe('built arrays', () => {
  test('are not changed by later calls on the builder', () => {
    const merge = new MergeFileListBuilder().addFileObjects([file('a.txt')]);
    const merged = merge.buildFileArray();
    merge.addFileObjects([file('b.txt')]);
    expect(merged).toHaveLength(1);
    expect(merge.build()).toHaveLength(2);

    const local = new LocalFileListBuilder().addFileObject(file('a.txt'));
    const built = local.buildFileArray();
    local.addFileObject(file('b.txt'));
    expect(built).toHaveLength(1);
  });
});

describe('failed requests', () => {
  // An unhandled rejection makes the vitest run fail.
  test('are reported by build(), even when it is called later', async () => {
    const builder = new RemoteFileListBuilder().addFile(source('a.txt', 'server/error'));
    await new Promise((resolve) => setTimeout(resolve, 100));
    await expect(builder.build()).rejects.toThrowError('status: 500');
  });
  test('are ignored when the file is replaced', async () => {
    const builder = new RemoteFileBuilder().addFile(source('a.txt', 'client/error')).addFile(source('b.txt'));
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect((await builder.build()).name).toBe('b.txt');
  });
  test('building without any file throws', async () => {
    await expect(new RemoteFileBuilder().build()).rejects.toThrowError('File is not defined.');
  });
});
