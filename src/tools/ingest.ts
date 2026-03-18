import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import MiniVectorDatabase from 'mcp-store-db';
import { extractErrorMessage } from '../utils/error.js';

export function registerIngestTool(server: McpServer, db: MiniVectorDatabase) {
  server.registerTool(
    'ingest_document',
    {
      description:
        'Ingests a file into the database. The pipeline reads the file, stores it as a document, splits the content into chunks using recursive character splitting, generates vector embeddings for each chunk, and persists everything to disk. Supports .txt, .pdf, and .csv file types. Text files read the full content with the file name as metadata. PDF files extract text with page info as metadata. CSV files expect content and metadata columns where each row becomes a separate document. The filePath parameter (string, required) is the absolute or relative path to the file to ingest. The document ID (for `.txt`/`.pdf`), an array of document IDs (for `.csv`), or `null` if parsing failed.',

      inputSchema: {
        filePath: z.string().describe('Absolute or relative path to the file to ingest'),
      },
    },
    async ({ filePath }) => {
      try {
        const results = await db.ingest(filePath);
        return {
          content: [{ type: 'text' as const, text: `Ingested document successfully. ID: ${JSON.stringify(results)}` }],
        };
      } catch (error) {
        return {
          isError: true,
          content: [{ type: 'text', text: `Ingestion failed: ${extractErrorMessage(error)}` }],
        };
      }
    },
  );
}
