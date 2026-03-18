# mcp-store-db-server

An MCP (Model Context Protocol) server that wraps [`mcp-store-db`](https://www.npmjs.com/package/mcp-store-db) — a lightweight vector database for document ingestion, chunking, embedding, and semantic search. This server exposes `mcp-store-db` as a set of tools that any MCP-compatible client (like Claude Desktop) can call over stdio.

## How it works

```
LLM Client (Claude Desktop) --> stdio --> MCP Server (this project) --> mcp-store-db --> Documents/Chunks/Vectors
```

The server acts as a bridge between an LLM and the vector database. The LLM decides which tool to call based on the user's request, and the server executes it against `mcp-store-db`.

## Tools

| Tool | Description |
|---|---|
| `ingest_document` | Ingest a file (.txt, .pdf, .csv) into the vector store |
| `semantic_search` | Search documents by meaning using cosine similarity |
| `list_documents` | List all ingested documents |
| `get_document` | Retrieve a document by ID |
| `delete_document` | Delete a document and all its associated chunks and vectors |

## Setup

### Prerequisites

- Node.js >= 18
- An MCP client (e.g. Claude Desktop)

### Install dependencies

```bash
npm install
```

### Build

```bash
npm run build
```

### Claude Desktop configuration

Add the following to your Claude Desktop config (`Settings > Developer > Edit Config`):

```json
{
  "mcpServers": {
    "mcp-store-db": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-server/dist/server.js"],
      "env": {
        "STORE_PATH": "/absolute/path/to/database",
        "STORE_NAME": "default"
      }
    }
  }
}
```

Restart Claude Desktop after saving. You should see the tools available via the hammer icon in the chat input.

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `STORE_PATH` | Path to the database storage directory | `./database` |
| `STORE_NAME` | Name of the database | `default` |
| `CHUNK_SIZE` | Size of text chunks during ingestion | `500` |
| `CHUNK_OVERLAP` | Overlap between consecutive chunks | `0` |
| `SEARCH_LIMIT` | Maximum number of search results | `5` |

## Usage

Once connected to Claude Desktop, just chat naturally:

- *"Ingest this file: /path/to/document.pdf"*
- *"What does the document say about X?"*
- *"List all my documents"*
- *"Delete document with ID abc-123"*

Claude will automatically pick the right tool based on your request.

## Related

- [`mcp-store-db`](https://www.npmjs.com/package/mcp-store-db) — The vector database package this server wraps

## License

ISC
