#!/usr/bin/env node
import {
  listStoryLanguages,
  getStoryEpisode,
  getLanguageReadingHub,
} from '../src/stories.js';
import { SERVER_INFO, startStdioServer } from '../src/mcp.js';

function printHelp() {
  const help = `contextcat-stories-mcp v${SERVER_INFO.version} — Graded mystery short stories in 39 languages (MCP server & CLI)

Usage:
  contextcat-stories-mcp                           Start MCP stdio server (default)
  contextcat-stories-mcp mcp                       Start MCP stdio server explicitly
  contextcat-stories-mcp languages [--live]        List all 39 languages and available Episode 1 stories
  contextcat-stories-mcp hub <lang>                Fetch curated reading hub for a language (e.g. da, nl, es, ja)
  contextcat-stories-mcp story <lang> [slug]       Fetch Episode 1 graded story Markdown
                                                   Slugs: lost-things-office (default), the-swap, margin-notes, yuki-in-london (en)
  contextcat-stories-mcp --help | --version

Interactive tap-to-explain web reader: https://contextcat.app/read
`;
  process.stdout.write(help);
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];

  if (!cmd || cmd === 'mcp' || cmd === '--stdio') {
    startStdioServer();
    return;
  }

  if (cmd === '-h' || cmd === '--help' || cmd === 'help') {
    printHelp();
    return;
  }

  if (cmd === '-v' || cmd === '--version') {
    process.stdout.write(`${SERVER_INFO.version}\n`);
    return;
  }

  try {
    if (cmd === 'languages' || cmd === 'list') {
      const includeLiveSummary = args.includes('--live');
      const res = await listStoryLanguages({ includeLiveSummary });
      process.stdout.write(`${JSON.stringify(res, null, 2)}\n`);
      return;
    }

    if (cmd === 'hub') {
      const language = args[1];
      if (!language) throw new Error('Usage: contextcat-stories-mcp hub <lang>');
      const res = await getLanguageReadingHub({ language });
      process.stdout.write(`${JSON.stringify(res, null, 2)}\n`);
      return;
    }

    if (cmd === 'story' || cmd === 'episode') {
      const language = args[1];
      const story = args[2] || 'lost-things-office';
      if (!language) throw new Error('Usage: contextcat-stories-mcp story <lang> [story-slug]');
      const res = await getStoryEpisode({ language, story });
      process.stdout.write(`${JSON.stringify(res, null, 2)}\n`);
      return;
    }

    throw new Error(`Unknown command "${cmd}". Run "contextcat-stories-mcp --help" for usage.`);
  } catch (err) {
    process.stderr.write(`Error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exit(1);
  }
}

main();
