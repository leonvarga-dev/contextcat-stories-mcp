import readline from 'node:readline';
import {
  listStoryLanguages,
  getStoryEpisode,
  getLanguageReadingHub,
} from './stories.js';

export const SERVER_INFO = {
  name: 'contextcat-stories-mcp',
  version: '1.0.0',
};

const SUPPORTED_PROTOCOL_VERSIONS = ['2025-03-26', '2024-11-05'];

export const TOOLS = [
  {
    name: 'list_story_languages',
    description:
      'List all 39 supported languages and available Episode 1 graded mystery short stories (lost-things-office A1-A2, the-swap B1-B2, margin-notes C1, plus yuki-in-london for English) on ContextCat.',
    inputSchema: {
      type: 'object',
      properties: {
        includeLiveSummary: {
          type: 'boolean',
          description: 'When true, also fetches the live overview from https://contextcat.app/llms.txt.',
          default: false,
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'get_story_episode',
    description:
      'Fetch live Episode 1 graded short story text in Markdown from contextcat.app for any of 39 languages (e.g. da, nl, es, de, ja, ko, sk, en) and story slug (lost-things-office, the-swap, margin-notes, yuki-in-london), plus the interactive tap-to-explain browser reader URL.',
    inputSchema: {
      type: 'object',
      properties: {
        language: {
          type: 'string',
          description: 'Language code (e.g. "da", "nl", "es", "de", "ja", "ko", "sk", "en", "pt-br", "zh-tw") or language name.',
        },
        story: {
          type: 'string',
          enum: ['lost-things-office', 'the-swap', 'margin-notes', 'yuki-in-london'],
          description: 'Story slug (default: "lost-things-office"). "yuki-in-london" is English ("en") only.',
          default: 'lost-things-office',
        },
      },
      required: ['language'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: 'get_language_reading_hub',
    description:
      'Fetch the live curated reading hub (all CEFR levels A1-A2, B1-B2, C1, episode summaries, word counts, and links) for any of the 39 supported languages from https://contextcat.app/read/<lang>.',
    inputSchema: {
      type: 'object',
      properties: {
        language: {
          type: 'string',
          description: 'Language code (e.g. "da", "nl", "es", "de", "ja", "ko", "sk", "en") or language name.',
        },
      },
      required: ['language'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
];

export async function handleJsonRpcMessage(message) {
  if (!message || typeof message !== 'object' || message.jsonrpc !== '2.0') {
    return {
      jsonrpc: '2.0',
      id: message?.id ?? null,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request.' },
    };
  }

  const { id, method, params } = message;
  const isNotification = id === undefined || id === null;

  if (method === 'notifications/initialized' || method === 'notifications/cancelled') {
    return null;
  }

  if (method === 'initialize') {
    const requestedVersion = params?.protocolVersion;
    const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(requestedVersion)
      ? requestedVersion
      : SUPPORTED_PROTOCOL_VERSIONS[0];
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
        instructions:
          'Read-only MCP server fetching live graded short stories (A1–C1) across 39 languages from https://contextcat.app via Accept: text/markdown.',
      },
    };
  }

  if (method === 'ping') {
    return { jsonrpc: '2.0', id, result: {} };
  }

  if (method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: { tools: TOOLS },
    };
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const args = params?.arguments ?? {};
    try {
      let data;
      if (toolName === 'list_story_languages') {
        data = await listStoryLanguages(args);
      } else if (toolName === 'get_story_episode') {
        data = await getStoryEpisode(args);
      } else if (toolName === 'get_language_reading_hub') {
        data = await getLanguageReadingHub(args);
      } else {
        return {
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: `Unknown tool: ${String(toolName)}` },
        };
      }

      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [
            {
              type: 'text',
              text: JSON.stringify(data, null, 2),
            },
          ],
          isError: false,
        },
      };
    } catch (err) {
      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [
            {
              type: 'text',
              text: `Error running ${String(toolName)}: ${err instanceof Error ? err.message : String(err)}`,
            },
          ],
          isError: true,
        },
      };
    }
  }

  if (isNotification) {
    return null;
  }

  return {
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${String(method)}` },
  };
}

export function startStdioServer(input = process.stdin, output = process.stdout) {
  const rl = readline.createInterface({ input, crlfDelay: Infinity });

  rl.on('line', async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch {
      const parseErr = {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: invalid JSON.' },
      };
      output.write(`${JSON.stringify(parseErr)}\n`);
      return;
    }

    const response = await handleJsonRpcMessage(msg);
    if (response !== null) {
      output.write(`${JSON.stringify(response)}\n`);
    }
  });

  return rl;
}
