import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import {
  LANGUAGES,
  listStoryLanguages,
  getStoryEpisode,
  getLanguageReadingHub,
  resolveLanguage,
  resolveStory,
} from '../src/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN_PATH = path.resolve(__dirname, '../bin/contextcat-stories-mcp.js');

test('list_story_languages returns all 39 languages and 118 Episode 1 stories', async () => {
  const res = await listStoryLanguages();
  assert.equal(LANGUAGES.length, 39);
  assert.equal(res.totalLanguages, 39);
  assert.equal(res.totalEpisode1Stories, 118);

  const en = res.languages.find((l) => l.code === 'en');
  assert.equal(en.storyCount, 4);
  assert.ok(en.stories.some((s) => s.slug === 'yuki-in-london'));

  const da = res.languages.find((l) => l.code === 'da');
  assert.equal(da.storyCount, 3);
  assert.equal(da.hubUrl, 'https://contextcat.app/read/da');
});

test('language and story validation rejects invalid slugs cleanly', () => {
  assert.equal(resolveLanguage('DA').code, 'da');
  assert.equal(resolveLanguage('Danish').code, 'da');
  assert.equal(resolveLanguage('pt_br').code, 'pt-br');
  assert.throws(() => resolveLanguage('klingon'), /Unsupported language/);
  assert.throws(() => resolveStory('yuki-in-london', 'da'), /only available for: en/);
});

test('live fetch: get_story_episode("da", "lost-things-office") fetches Danish Ep 1 Markdown', async () => {
  const episode = await getStoryEpisode({
    language: 'da',
    story: 'lost-things-office',
  });

  assert.equal(episode.language.code, 'da');
  assert.equal(episode.story.slug, 'lost-things-office');
  assert.equal(episode.story.level, 'A1-A2');
  assert.equal(episode.readerUrl, 'https://contextcat.app/read/da/lost-things-office/ep-1');
  assert.match(episode.contentType, /text\/markdown/);
  assert.match(episode.title, /Hittegodskontoret|Danish/i);
  assert.match(episode.markdown, /Hittegodskontoret/i);
  assert.ok(episode.markdown.length > 500, 'story markdown should contain full episode text');
});

test('live fetch: get_language_reading_hub("da") fetches curated Danish reading hub', async () => {
  const hub = await getLanguageReadingHub({ language: 'da' });
  assert.equal(hub.language.code, 'da');
  assert.equal(hub.hubUrl, 'https://contextcat.app/read/da');
  assert.equal(hub.stories.length, 3);
  assert.match(hub.markdown, /Hittegodskontoret/i);
});

test('MCP stdio JSON-RPC 2.0 round-trip: initialize -> tools/list -> live get_story_episode', async () => {
  const child = spawn(process.execPath, [BIN_PATH], {
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  const responses = [];
  let stderrBuf = '';
  child.stderr.on('data', (chunk) => {
    stderrBuf += chunk.toString('utf8');
  });

  let stdoutBuf = '';
  const waitForResponses = (expectedCount) =>
    new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error(`Timed out waiting for ${expectedCount} MCP responses; got ${responses.length}. stderr=${stderrBuf}`));
      }, 15000);

      const onData = (chunk) => {
        stdoutBuf += chunk.toString('utf8');
        let nl;
        while ((nl = stdoutBuf.indexOf('\n')) !== -1) {
          const line = stdoutBuf.slice(0, nl).trim();
          stdoutBuf = stdoutBuf.slice(nl + 1);
          if (line) responses.push(JSON.parse(line));
        }
        if (responses.length >= expectedCount) {
          clearTimeout(timeout);
          child.stdout.off('data', onData);
          resolve();
        }
      };
      child.stdout.on('data', onData);
    });

  const done = waitForResponses(4);

  const send = (obj) => child.stdin.write(`${JSON.stringify(obj)}\n`);
  send({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2025-03-26',
      capabilities: {},
      clientInfo: { name: 'node-test-client', version: '1.0.0' },
    },
  });
  send({ jsonrpc: '2.0', method: 'notifications/initialized' });
  send({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  send({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: { name: 'list_story_languages', arguments: {} },
  });
  send({
    jsonrpc: '2.0',
    id: 4,
    method: 'tools/call',
    params: {
      name: 'get_story_episode',
      arguments: { language: 'da', story: 'lost-things-office' },
    },
  });

  await done;
  child.stdin.end();

  assert.equal(stderrBuf, '');
  assert.equal(responses[0].id, 1);
  assert.equal(responses[0].result.serverInfo.name, 'contextcat-stories-mcp');

  assert.equal(responses[1].id, 2);
  assert.deepEqual(
    responses[1].result.tools.map((t) => t.name),
    ['list_story_languages', 'get_story_episode', 'get_language_reading_hub'],
  );

  assert.equal(responses[2].id, 3);
  const langsPayload = JSON.parse(responses[2].result.content[0].text);
  assert.equal(langsPayload.totalLanguages, 39);

  assert.equal(responses[3].id, 4);
  assert.equal(responses[3].result.isError, false);
  const epPayload = JSON.parse(responses[3].result.content[0].text);
  assert.equal(epPayload.readerUrl, 'https://contextcat.app/read/da/lost-things-office/ep-1');
  assert.match(epPayload.markdown, /Hittegodskontoret/i);
});
