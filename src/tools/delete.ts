import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import MiniVectorDatabase from 'mcp-store-db';
import { extractErrorMessage } from '../utils/error.js';

export function registerDeleteTool(server: McpServer, db: MiniVectorDatabase) {
  server.registerTool(
    'delete_document',
    {
      description:
        'Deletes a document and cascades the deletion to all associated data. This removes the document from the document store, all chunks that were generated from it from the chunk store, and all vector embeddings for those chunks from the vector store. This operation is irreversible.',
      inputSchema: {
        query: z.string().describe('The UUID of the document to delete'),
      },
    },
    async ({ query }) => {
      try {
        await db.deleteDoc(query);
        return {
          content: [{ type: 'text', text: `Document deleted successfully` }],
        };
      } catch (error) {
        return {
          isError: true,
          content: [
            { type: 'text', text: `Document deletion failed: ${extractErrorMessage(error)}` },
          ],
        };
      }
    },
  );
}
