import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import MiniVectorDatabase from 'mcp-store-db';
import { extractErrorMessage } from '../utils/error.js';

export function registerSearchTool(server: McpServer, db: MiniVectorDatabase) {
  server.registerTool(
    'semantic_search',
    {
      description:
        'Performs a semantic search across all ingested documents. The input text is converted into a vector embedding using the same model used during ingestion, then compared against all stored chunk embeddings via cosine similarity. Results are ranked by score (highest first) and limited to the configured `searchLimit`',

      inputSchema: {
        query: z.string().describe('The search query text'),
      },
    },

    async ({ query }) => {
      try {
        const results = await db.query(query);
        return {
          content: [{ type: 'text' as const, text: JSON.stringify(results, null, 2) }],
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: 'text', text: `Search failed: ${extractErrorMessage(error)}` }],
        };
      }
    },
  );
}
