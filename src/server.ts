import server from './index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import MiniVectorDatabase from 'mcp-store-db';
import config from './config.js';
import { registerSearchTool } from './tools/search.js';
import { registerIngestTool } from './tools/ingest.js';
import { registerListTool } from './tools/list.js';
import { registerGetTool } from './tools/get.js';
import { registerDeleteTool } from './tools/delete.js';

async function main() {
  const db = new MiniVectorDatabase({
    location: config.STORE_PATH,
    name: config.STORE_NAME,
    chunkConfiguration: {
      ...(config.CHUNK_OVERLAP ? { overlap: parseInt(config.CHUNK_OVERLAP) } : {}),
      ...(config.CHUNK_SIZE ? { size: parseInt(config.CHUNK_SIZE) } : {}),
      separators: ['\n\n', '\n', '. ', ' '],
    },
    vectorConfigurations: {
      cacheDir: './models',
      ...(config.SEARCH_LIMIT ? { searchLimit: parseInt(config.SEARCH_LIMIT) } : {}),
      model: 'Xenova/all-MiniLM-L6-v2',
    },
  });
  await db.init();

  // Tools
  registerSearchTool(server, db);
  registerIngestTool(server, db);
  registerListTool(server, db);
  registerGetTool(server, db);
  registerDeleteTool(server, db);

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error in main():', error);
  process.exit(1);
});
