import { describe, expect, test } from 'vitest';
import { LocalFileArrayBuilder } from './local';
import { MergeFileListBuilder } from './merge';
import { RemoteFileBuilder, RemoteFileArrayBuilder } from './remote';

const url = (path: string) => `http://localhost:3000/api/${path}/`;
const source = (name: string, path = 'success') => ({ name, mimeType: 'text/plain', url: url(path) });
const file = (name: string) => new File([name], name, { type: 'text/plain' });

describe('generated files', () => {
  test('keep the name, the type, the content and the order', async () => {
    const builder = new RemoteFileArrayBuilder().addBlob({
      name: 'a.txt',
      mimeType: 'text/plain',
      blob: new Blob(['a']),
    });
    await builder.addFiles([source('b.txt'), source('c.txt')]);
    const files = builder.addFileObject(file('d.txt')).build();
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
    const merged = merge.build();
    merge.addFileObjects([file('b.txt')]);
    expect(merged).toHaveLength(1);
    expect(merge.build()).toHaveLength(2);

    const local = new LocalFileArrayBuilder().addFileObject(file('a.txt'));
    const built = local.build();
    local.addFileObject(file('b.txt'));
    expect(built).toHaveLength(1);
  });
});

describe('failed requests', () => {
  test('reject addFile() and addFiles() without adding anything', async () => {
    const builder = new RemoteFileArrayBuilder();
    await expect(builder.addFiles([source('a.txt'), source('b.txt', 'server/error')])).rejects.toThrowError(
      'status: 500'
    );
    expect(builder.build()).toHaveLength(0);
    await expect(new RemoteFileBuilder().addFile(source('a.txt', 'client/error'))).rejects.toThrowError('status: 400');
  });
  test('building without any file throws', async () => {
    expect(() => new RemoteFileBuilder().build()).toThrowError('File is not defined.');
  });
});
