/**
 * Drops any TTL (expireAfterSeconds) index from the `images` collection.
 *
 * Product photos are stored only in MongoDB, so an expiry index on that
 * collection silently deletes live store photos. Removing the index from the
 * schema does not remove it from a database that already has it, so this runs
 * once per cold start. It is safe to run repeatedly: when no such index exists
 * it does nothing.
 */
const removeImageExpiryIndexes = async (db, logger = console) => {
  if (!db) return [];

  let indexes;
  try {
    indexes = await db.collection('images').indexes();
  } catch (error) {
    // Collection does not exist yet (fresh database): nothing to remove.
    if (error && (error.codeName === 'NamespaceNotFound' || error.code === 26)) return [];
    logger.error('[images] Could not read image indexes:', error.message);
    return [];
  }

  const dropped = [];
  for (const index of indexes) {
    if (index.expireAfterSeconds === undefined) continue;
    try {
      await db.collection('images').dropIndex(index.name);
      dropped.push(index.name);
      logger.warn(`[images] Removed expiry index "${index.name}" so product photos are no longer auto-deleted`);
    } catch (error) {
      logger.error(`[images] Could not remove expiry index "${index.name}":`, error.message);
    }
  }
  return dropped;
};

module.exports = { removeImageExpiryIndexes };
