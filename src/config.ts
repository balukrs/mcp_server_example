export default {
  STORE_PATH: process.env.STORE_PATH || './database',
  STORE_NAME: process.env.STORE_NAME || 'default',
  CHUNK_SIZE: process.env.CHUNK_SIZE,
  CHUNK_OVERLAP: process.env.CHUNK_OVERLAP,
  SEARCH_LIMIT: process.env.SEARCH_LIMIT,
};
