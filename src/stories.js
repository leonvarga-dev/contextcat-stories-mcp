export const BASE_URL = 'https://contextcat.app';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6737737343';
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.canerg.contextcat';

export const STORIES = [
  {
    slug: 'lost-things-office',
    level: 'A1-A2',
    label: 'Beginner (A1-A2)',
    languages: 'all-39',
    summary: 'On her first day at a station lost-and-found office, a clerk finds an old key tagged with her own name and a warning.',
  },
  {
    slug: 'the-swap',
    level: 'B1-B2',
    label: 'Intermediate (B1-B2)',
    languages: 'all-39',
    summary: 'A house-swap arrangement takes an unexpected turn when small clues inside the apartment suggest the owner is still watching.',
  },
  {
    slug: 'margin-notes',
    level: 'C1',
    label: 'Advanced (C1)',
    languages: 'all-39',
    summary: 'Handwritten annotations in the margins of a borrowed book pull a reader into an older mystery.',
  },
  {
    slug: 'yuki-in-london',
    level: 'A2-B1',
    label: 'Daily Serial (English only)',
    languages: ['en'],
    summary: 'A short daily English serial following Yuki navigating life and work in London.',
  },
];

export const LANGUAGES = [
  { code: 'sq', name: 'Albanian', nativeName: 'Shqip', storyCount: 3 },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', storyCount: 3 },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български', storyCount: 3 },
  { code: 'ca', name: 'Catalan', nativeName: 'Català', storyCount: 3 },
  { code: 'zh', name: 'Chinese (Simplified)', nativeName: '简体中文', storyCount: 3 },
  { code: 'zh-tw', name: 'Chinese (Traditional)', nativeName: '繁體中文', storyCount: 3 },
  { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski', storyCount: 3 },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština', storyCount: 3 },
  { code: 'da', name: 'Danish', nativeName: 'Dansk', storyCount: 3 },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', storyCount: 3 },
  { code: 'en', name: 'English', nativeName: 'English', storyCount: 4 },
  { code: 'et', name: 'Estonian', nativeName: 'Eesti', storyCount: 3 },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi', storyCount: 3 },
  { code: 'fr', name: 'French', nativeName: 'Français', storyCount: 3 },
  { code: 'de', name: 'German', nativeName: 'Deutsch', storyCount: 3 },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', storyCount: 3 },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', storyCount: 3 },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', storyCount: 3 },
  { code: 'is', name: 'Icelandic', nativeName: 'Íslenska', storyCount: 3 },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', storyCount: 3 },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', storyCount: 3 },
  { code: 'ko', name: 'Korean', nativeName: '한국어', storyCount: 3 },
  { code: 'lv', name: 'Latvian', nativeName: 'Latviešu', storyCount: 3 },
  { code: 'lt', name: 'Lithuanian', nativeName: 'Lietuvių', storyCount: 3 },
  { code: 'mt', name: 'Maltese', nativeName: 'Malti', storyCount: 3 },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk', storyCount: 3 },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', storyCount: 3 },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', storyCount: 3 },
  { code: 'pt-br', name: 'Portuguese (Brazil)', nativeName: 'Português (Brasil)', storyCount: 3 },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', storyCount: 3 },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', storyCount: 3 },
  { code: 'sr', name: 'Serbian', nativeName: 'Српски', storyCount: 3 },
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina', storyCount: 3 },
  { code: 'sl', name: 'Slovenian', nativeName: 'Slovenščina', storyCount: 3 },
  { code: 'es', name: 'Spanish', nativeName: 'Español', storyCount: 3 },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', storyCount: 3 },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', storyCount: 3 },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', storyCount: 3 },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', storyCount: 3 },
];

const LANGUAGE_BY_CODE = new Map(LANGUAGES.map((l) => [l.code, l]));

export function resolveLanguage(input) {
  if (!input || typeof input !== 'string') {
    throw new Error('Provide a language code (e.g. "da", "nl", "es", "de", "ja", "ko", "sk", "en") or language name.');
  }
  const normalized = input.trim().toLowerCase().replace(/_/g, '-');
  if (LANGUAGE_BY_CODE.has(normalized)) {
    return LANGUAGE_BY_CODE.get(normalized);
  }
  const byName = LANGUAGES.find(
    (l) => l.name.toLowerCase() === normalized || l.nativeName.toLowerCase() === normalized,
  );
  if (byName) return byName;

  throw new Error(
    `Unsupported language "${input}". Use list_story_languages to see all 39 supported language codes (e.g. da, nl, es, de, ja, ko, sk, en, zh-tw, pt-br).`,
  );
}

export function resolveStory(storySlug, langCode) {
  if (!storySlug || typeof storySlug !== 'string') {
    throw new Error('Provide a story slug: "lost-things-office", "the-swap", "margin-notes", or "yuki-in-london" (English only).');
  }
  const normalized = storySlug.trim().toLowerCase();
  const story = STORIES.find((s) => s.slug === normalized);
  if (!story) {
    throw new Error(
      `Unknown story "${storySlug}". Valid stories: ${STORIES.map((s) => s.slug).join(', ')}.`,
    );
  }
  if (Array.isArray(story.languages) && !story.languages.includes(langCode)) {
    throw new Error(
      `Story "${story.slug}" is only available for: ${story.languages.join(', ')} (requested "${langCode}").`,
    );
  }
  return story;
}

/**
 * Parse YAML frontmatter returned by contextcat.app text/markdown endpoints.
 */
export function parseMarkdownFrontmatter(rawText) {
  const normalized = String(rawText ?? '').replace(/\r\n/g, '\n');
  const fmMatch = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!fmMatch) {
    return { metadata: {}, body: normalized.trim() };
  }
  const metadata = {};
  for (const line of fmMatch[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key) metadata[key] = val;
  }
  return { metadata, body: fmMatch[2].trim() };
}

/**
 * Strip HTML cleanly as a fallback if a proxy or server ever returns text/html.
 */
function htmlToReadableText(html) {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<\/(p|div|h1|h2|h3|h4|li|br)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Fetch Markdown from contextcat.app with `Accept: text/markdown` and clean `.md` / HTML fallback.
 */
export async function fetchContextCatMarkdown(urlPath, { fetchImpl = globalThis.fetch, timeoutMs = 15000 } = {}) {
  const rawUrl = urlPath.startsWith('http') ? urlPath : `${BASE_URL}${urlPath}`;
  const parsed = new URL(rawUrl);
  if (parsed.origin !== BASE_URL) {
    throw new Error(`Refusing non-ContextCat origin: ${parsed.origin}`);
  }
  const url = parsed.toString();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetchImpl(url, {
      headers: {
        Accept: 'text/markdown, text/plain;q=0.9, text/html;q=0.5',
        'User-Agent': 'contextcat-stories-mcp/1.0.0 (+https://github.com/leonvarga-dev/contextcat-stories-mcp)',
      },
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${url}`);
    }

    const contentType = res.headers.get('content-type') || '';
    const text = await res.text();

    if (contentType.includes('text/markdown') || contentType.includes('text/plain') || text.trimStart().startsWith('---')) {
      return { url, contentType, text, format: 'markdown' };
    }

    // Fallback 1: try explicit `.md` twin endpoint if HTML was returned
    if (!url.endsWith('.md') && !url.endsWith('.txt')) {
      try {
        const mdRes = await fetchImpl(`${url}.md`, {
          headers: {
            Accept: 'text/markdown',
            'User-Agent': 'contextcat-stories-mcp/1.0.0',
          },
          signal: controller.signal,
        });
        if (mdRes.ok) {
          const mdText = await mdRes.text();
          return {
            url,
            contentType: mdRes.headers.get('content-type') || 'text/markdown',
            text: mdText,
            format: 'markdown-twin',
          };
        }
      } catch {
        // Fall through to clean HTML text extraction
      }
    }

    return {
      url,
      contentType,
      text: htmlToReadableText(text),
      format: 'html-fallback',
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Tool 1: list_story_languages
 */
export async function listStoryLanguages({ includeLiveSummary = false, fetchImpl } = {}) {
  const languages = LANGUAGES.map((l) => ({
    ...l,
    hubUrl: `${BASE_URL}/read/${l.code}`,
    stories: STORIES.filter((s) => s.languages === 'all-39' || s.languages.includes(l.code)).map((s) => ({
      slug: s.slug,
      level: s.level,
      episode1Url: `${BASE_URL}/read/${l.code}/${s.slug}/ep-1`,
    })),
  }));

  let liveOverview = null;
  if (includeLiveSummary) {
    const live = await fetchContextCatMarkdown('/llms.txt', { fetchImpl });
    liveOverview = {
      sourceUrl: `${BASE_URL}/llms.txt`,
      excerpt: live.text.split('\n').slice(0, 12).join('\n'),
    };
  }

  return {
    totalLanguages: languages.length,
    totalEpisode1Stories: languages.reduce((sum, l) => sum + l.storyCount, 0),
    storiesCatalog: STORIES,
    languages,
    liveOverview,
    webReaderHub: `${BASE_URL}/read`,
    apps: {
      ios: APP_STORE_URL,
      android: GOOGLE_PLAY_URL,
    },
  };
}

/**
 * Tool 2: get_story_episode
 */
export async function getStoryEpisode({ language, story = 'lost-things-office', fetchImpl } = {}) {
  const lang = resolveLanguage(language);
  const storyInfo = resolveStory(story, lang.code);
  const readerUrl = `${BASE_URL}/read/${lang.code}/${storyInfo.slug}/ep-1`;

  const fetched = await fetchContextCatMarkdown(`/read/${lang.code}/${storyInfo.slug}/ep-1`, { fetchImpl });
  const { metadata, body } = parseMarkdownFrontmatter(fetched.text);

  return {
    language: lang,
    story: {
      slug: storyInfo.slug,
      level: storyInfo.level,
      label: storyInfo.label,
      episode: 1,
    },
    title: metadata.title || `${lang.name} — ${storyInfo.slug} (Episode 1)`,
    description: metadata.description || storyInfo.summary,
    readerUrl: metadata.url || readerUrl,
    format: fetched.format,
    contentType: fetched.contentType,
    markdown: body,
    continueReading: {
      interactiveBrowserReader: readerUrl,
      ios: APP_STORE_URL,
      android: GOOGLE_PLAY_URL,
    },
  };
}

/**
 * Tool 3: get_language_reading_hub
 */
export async function getLanguageReadingHub({ language, fetchImpl } = {}) {
  const lang = resolveLanguage(language);
  const hubUrl = `${BASE_URL}/read/${lang.code}`;

  const fetched = await fetchContextCatMarkdown(`/read/${lang.code}`, { fetchImpl });
  const { metadata, body } = parseMarkdownFrontmatter(fetched.text);

  const availableStories = STORIES.filter(
    (s) => s.languages === 'all-39' || s.languages.includes(lang.code),
  ).map((s) => ({
    slug: s.slug,
    level: s.level,
    label: s.label,
    episode1Url: `${BASE_URL}/read/${lang.code}/${s.slug}/ep-1`,
  }));

  return {
    language: lang,
    title: metadata.title || `Free ${lang.name} Short Stories (A1 to C1) | ContextCat`,
    description: metadata.description || '',
    hubUrl: metadata.url || hubUrl,
    format: fetched.format,
    contentType: fetched.contentType,
    stories: availableStories,
    markdown: body,
    apps: {
      ios: APP_STORE_URL,
      android: GOOGLE_PLAY_URL,
    },
  };
}
