import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import MiniVectorDatabase from 'mcp-store-db';
import { extractErrorMessage } from '../utils/error.js';

export function registerGetTool(server: McpServer, db: MiniVectorDatabase) {
  server.registerTool(
    'get_document',
    {
      description:
        'Retrieves a single document by its ID. Returns the full document object including content and metadata, or `undefined` if no document with that ID exists.',
      inputSchema: {
        query: z.string().describe('The UUID of the document to retrieve'),
      },
    },
    async ({ query }) => {
      try {
        const results = await db.getDoc(query);
        return {
          content: [{ type: 'text' as const, text: JSON.stringify(results, null, 2) }],
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: 'text', text: `Document fetch failed: ${extractErrorMessage(error)}` }],
        };
      }
    },
  );
}
