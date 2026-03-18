import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import MiniVectorDatabase from 'mcp-store-db';
import { extractErrorMessage } from '../utils/error.js';

export function registerListTool(server: McpServer, db: MiniVectorDatabase) {
  server.registerTool(
    'list_documents',
    {
      description:
        'Lists all documents currently stored in the database. Returns the full document objects including their content and metadata. Useful for browsing what has been ingested or for building document management interfaces.',

    },

    async () => {
      try {
        const results = await db.listDoc();
        return {
          content: [{ type: 'text' as const, text: JSON.stringify(results, null, 2) }],
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: 'text', text: `Listing failed: ${extractErrorMessage(error)}` }],
        };
      }
    },
  );
}
