/**
 * Builds the MongoDB connection string for the one-off scripts in this
 * folder, the same way the website does (backend_node/src/config/config.js):
 *   1. MONGODB_URI, if set, is used as it is.
 *   2. Otherwise MONGO_URL is used, with DB_NAME added as the database
 *      when MONGO_URL doesn't already name one.
 * DB_NAME defaults to "shriramya", the database these scripts were written for.
 */
const DEFAULT_DB_NAME = 'shriramya';

const addDbName = (baseUrl, dbName) => {
  const [base, query] = baseUrl.split('?');
  // mongodb://user:pass@host1,host2/dbname -> path is everything after the first "/" following "@" or "//".
  const afterScheme = base.replace(/^mongodb(\+srv)?:\/\//, '');
  const hostAndPath = afterScheme.includes('@') ? afterScheme.slice(afterScheme.indexOf('@') + 1) : afterScheme;
  const slash = hostAndPath.indexOf('/');
  const existingDb = slash === -1 ? '' : hostAndPath.slice(slash + 1);
  if (existingDb) return baseUrl; // already names a database

  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${dbName}${query !== undefined ? `?${query}` : ''}`;
};

const getMongoUrl = (env = process.env) => {
  if (env.MONGODB_URI) return env.MONGODB_URI;
  if (env.MONGO_URL) return addDbName(env.MONGO_URL, env.DB_NAME || DEFAULT_DB_NAME);
  return null;
};

const requireMongoUrl = () => {
  const url = getMongoUrl();
  if (!url) {
    console.error('Set MONGODB_URI, or MONGO_URL (and DB_NAME if not "shriramya"), before running this script.');
    process.exit(1);
  }
  return url;
};

module.exports = { getMongoUrl, requireMongoUrl, addDbName };
