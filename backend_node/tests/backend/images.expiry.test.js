const { removeImageExpiryIndexes } = require('../../src/db/removeImageExpiryIndexes');
const Image = require('../../src/models/images.model');

const quietLogger = { warn: jest.fn(), error: jest.fn() };

const fakeDb = (indexes, { indexesError } = {}) => {
  const collection = {
    indexes: jest.fn(async () => {
      if (indexesError) throw indexesError;
      return indexes;
    }),
    dropIndex: jest.fn(async () => ({ ok: 1 })),
  };
  return { db: { collection: jest.fn(() => collection) }, collection };
};

describe('image expiry', () => {
  it('the Image schema has no expiry index', () => {
    const ttl = Image.schema.indexes().filter(([, opts]) => opts && opts.expireAfterSeconds !== undefined);
    expect(ttl).toEqual([]);
  });

  it('drops an existing expiry index and keeps the others', async () => {
    const { db, collection } = fakeDb([
      { name: '_id_', key: { _id: 1 } },
      { name: 'imageId_1', key: { imageId: 1 }, unique: true },
      { name: 'createdAt_1', key: { createdAt: 1 }, expireAfterSeconds: 7776000 },
    ]);

    const dropped = await removeImageExpiryIndexes(db, quietLogger);

    expect(dropped).toEqual(['createdAt_1']);
    expect(collection.dropIndex).toHaveBeenCalledTimes(1);
    expect(collection.dropIndex).toHaveBeenCalledWith('createdAt_1');
  });

  it('does nothing when there is no expiry index', async () => {
    const { db, collection } = fakeDb([{ name: '_id_', key: { _id: 1 } }]);
    expect(await removeImageExpiryIndexes(db, quietLogger)).toEqual([]);
    expect(collection.dropIndex).not.toHaveBeenCalled();
  });

  it('does nothing on a fresh database without the images collection', async () => {
    const err = Object.assign(new Error('ns does not exist'), { code: 26, codeName: 'NamespaceNotFound' });
    const { db, collection } = fakeDb([], { indexesError: err });
    expect(await removeImageExpiryIndexes(db, quietLogger)).toEqual([]);
    expect(collection.dropIndex).not.toHaveBeenCalled();
  });
});
