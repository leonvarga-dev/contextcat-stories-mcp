# contextcat-stories-mcp

Zero-dependency Model Context Protocol (MCP) server and CLI for fetching live graded mystery short stories (CEFR **A1–A2**, **B1–B2**, and **C1**) across **39 languages** from [ContextCat](https://contextcat.app/read) via native `Accept: text/markdown` endpoints.

Give Claude, Cursor, or any MCP-compatible tutor assistant instant access to 118 original Episode 1 stories for reading comprehension, vocabulary quizzes, grammar breakdowns, and bilingual practice — with direct links to the free tap-to-explain web reader.

- **`list_story_languages`** — Lists all 39 supported languages and available Episode 1 stories (`lost-things-office` A1–A2, `the-swap` B1–B2, `margin-notes` C1, plus `yuki-in-london` for English).
- **`get_story_episode`** — Fetches live Episode 1 Markdown for any `(language, story)` pair directly from `https://contextcat.app/read/<lang>/<story>/ep-1` plus the interactive browser reader URL.
- **`get_language_reading_hub`** — Fetches the curated CEFR reading hub for any of the 39 languages from `https://contextcat.app/read/<lang>`.

Zero third-party dependencies — built on Node.js `>= 18` standard library (`fetch`, `readline`).

---

## Quick Start

### Clone & Test

```bash
git clone https://github.com/leonvarga-dev/contextcat-stories-mcp.git
cd contextcat-stories-mcp
npm test
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "contextcat-stories": {
      "command": "node",
      "args": ["/absolute/path/to/contextcat-stories-mcp/bin/contextcat-stories-mcp.js"]
    }
  }
}
```

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "contextcat-stories": {
      "command": "node",
      "args": ["/absolute/path/to/contextcat-stories-mcp/bin/contextcat-stories-mcp.js"]
    }
  }
}
```

---

## CLI Usage

```bash
# List all 39 languages and 118 Episode 1 stories
node bin/contextcat-stories-mcp.js languages

# Fetch Danish Episode 1 beginner mystery ("Hittegodskontoret") in Markdown
node bin/contextcat-stories-mcp.js story da lost-things-office

# Fetch intermediate Japanese Episode 1 ("the-swap")
node bin/contextcat-stories-mcp.js story ja the-swap

# Fetch curated Dutch reading hub (all 3 CEFR levels)
node bin/contextcat-stories-mcp.js hub nl
```

---

## Available Episode 1 Series

| Story Slug | CEFR Level | Languages | Premise |
|---|---|---|---|
| `lost-things-office` | A1–A2 (Beginner) | All 39 languages | On her first day at a station lost-and-found office, a clerk finds an old key tagged with her own name and a warning not to open the green door. |
| `the-swap` | B1–B2 (Intermediate) | All 39 languages | A home-swap arrangement turns strange when subtle clues suggest the apartment's owner never really left. |
| `margin-notes` | C1 (Advanced) | All 39 languages | Handwritten margin notes inside a borrowed book pull a reader into an unresolved mystery. |
| `yuki-in-london` | A2–B1 (Daily Serial) | English (`en`) | Short daily episodes following Yuki's life and work in London. |

---

## Supported Languages (39)

| Code | Language | Native Name | Reading Hub |
|---|---|---|---|
| `sq` | Albanian | Shqip | [contextcat.app/read/sq](https://contextcat.app/read/sq) |
| `ar` | Arabic | العربية | [contextcat.app/read/ar](https://contextcat.app/read/ar) |
| `bg` | Bulgarian | Български | [contextcat.app/read/bg](https://contextcat.app/read/bg) |
| `ca` | Catalan | Català | [contextcat.app/read/ca](https://contextcat.app/read/ca) |
| `zh` | Chinese (Simplified) | 简体中文 | [contextcat.app/read/zh](https://contextcat.app/read/zh) |
| `zh-tw` | Chinese (Traditional) | 繁體中文 | [contextcat.app/read/zh-tw](https://contextcat.app/read/zh-tw) |
| `hr` | Croatian | Hrvatski | [contextcat.app/read/hr](https://contextcat.app/read/hr) |
| `cs` | Czech | Čeština | [contextcat.app/read/cs](https://contextcat.app/read/cs) |
| `da` | Danish | Dansk | [contextcat.app/read/da](https://contextcat.app/read/da) |
| `nl` | Dutch | Nederlands | [contextcat.app/read/nl](https://contextcat.app/read/nl) |
| `en` | English | English | [contextcat.app/read/en](https://contextcat.app/read/en) |
| `et` | Estonian | Eesti | [contextcat.app/read/et](https://contextcat.app/read/et) |
| `fi` | Finnish | Suomi | [contextcat.app/read/fi](https://contextcat.app/read/fi) |
| `fr` | French | Français | [contextcat.app/read/fr](https://contextcat.app/read/fr) |
| `de` | German | Deutsch | [contextcat.app/read/de](https://contextcat.app/read/de) |
| `el` | Greek | Ελληνικά | [contextcat.app/read/el](https://contextcat.app/read/el) |
| `he` | Hebrew | עברית | [contextcat.app/read/he](https://contextcat.app/read/he) |
| `hu` | Hungarian | Magyar | [contextcat.app/read/hu](https://contextcat.app/read/hu) |
| `is` | Icelandic | Íslenska | [contextcat.app/read/is](https://contextcat.app/read/is) |
| `it` | Italian | Italiano | [contextcat.app/read/it](https://contextcat.app/read/it) |
| `ja` | Japanese | 日本語 | [contextcat.app/read/ja](https://contextcat.app/read/ja) |
| `ko` | Korean | 한국어 | [contextcat.app/read/ko](https://contextcat.app/read/ko) |
| `lv` | Latvian | Latviešu | [contextcat.app/read/lv](https://contextcat.app/read/lv) |
| `lt` | Lithuanian | Lietuvių | [contextcat.app/read/lt](https://contextcat.app/read/lt) |
| `mt` | Maltese | Malti | [contextcat.app/read/mt](https://contextcat.app/read/mt) |
| `no` | Norwegian | Norsk | [contextcat.app/read/no](https://contextcat.app/read/no) |
| `pl` | Polish | Polski | [contextcat.app/read/pl](https://contextcat.app/read/pl) |
| `pt` | Portuguese | Português | [contextcat.app/read/pt](https://contextcat.app/read/pt) |
| `pt-br` | Portuguese (Brazil) | Português (Brasil) | [contextcat.app/read/pt-br](https://contextcat.app/read/pt-br) |
| `ro` | Romanian | Română | [contextcat.app/read/ro](https://contextcat.app/read/ro) |
| `ru` | Russian | Русский | [contextcat.app/read/ru](https://contextcat.app/read/ru) |
| `sr` | Serbian | Српски | [contextcat.app/read/sr](https://contextcat.app/read/sr) |
| `sk` | Slovak | Slovenčina | [contextcat.app/read/sk](https://contextcat.app/read/sk) |
| `sl` | Slovenian | Slovenščina | [contextcat.app/read/sl](https://contextcat.app/read/sl) |
| `es` | Spanish | Español | [contextcat.app/read/es](https://contextcat.app/read/es) |
| `sv` | Swedish | Svenska | [contextcat.app/read/sv](https://contextcat.app/read/sv) |
| `th` | Thai | ไทย | [contextcat.app/read/th](https://contextcat.app/read/th) |
| `tr` | Turkish | Türkçe | [contextcat.app/read/tr](https://contextcat.app/read/tr) |
| `uk` | Ukrainian | Українська | [contextcat.app/read/uk](https://contextcat.app/read/uk) |

---

## Read Interactively & Continue Every Series

- **Free browser reader (Episode 1 in all 39 languages, tap any word for in-sentence meaning):** [contextcat.app/read](https://contextcat.app/read)
- **ContextCat on iPhone & iPad** (Episode 2+, daily news, PDF/EPUB imports, synchronized audio & spaced-repetition cards): [App Store](https://apps.apple.com/app/id6737737343)
- **ContextCat on Android:** [Google Play](https://play.google.com/store/apps/details?id=com.canerg.contextcat)

## Companion Zero-Upload Browser Reading Tools & 60 Book/Manga Difficulty Dossiers

Alongside this repository, we also publish **8 free, 100% client-side browser reading utilities** (zero file uploads, no sign-up) and **60 foreign book & manga difficulty dossiers** calibrated to CEFR and JLPT:

- **[8 Free Browser Reading Tools Hub](https://contextcat.app/tools)** — Zero-upload utilities for foreign-language readers and expats.
- **[EPUB & TXT Reading Level Analyzer (CEFR A1–C2)](https://contextcat.app/tools/epub-pdf-reading-level)** — Drop any DRM-free `.epub` or `.txt` file locally (parsed client-side via browser `DecompressionStream`) to estimate CEFR level, unique vocabulary, reading time, and the 25 hardest words.
- **[Japanese JLPT Level (N5–N1) & Kanji Density Checker](https://contextcat.app/tools/japanese-jlpt-kanji-checker)** — Estimate JLPT tier, kanji-vs-kana ratio, and inspect every unique kanji tagged N5–N1 locally.
- **[German Compound Word Splitter & `der/die/das` Checker](https://contextcat.app/tools/german-compound-word-splitter)** — Splits long German compound nouns (`Aufenthaltsgenehmigung`, `Krankenversicherungskarte`, etc.), highlights *Fugenlaut* linkers (`-s-`, `-n-`, `-er-`), and predicts gender from the final head noun.
- **[95% / 98% Reading Comprehension & Vocabulary Calculator](https://contextcat.app/tools/vocab-coverage-calculator)** — Models unknown words per 300-word page and text coverage based on Nation & Laufer's coverage thresholds.
- **[60 Foreign Book & Manga Reading Difficulty Dossiers](https://contextcat.app/books)** — Including [*Yotsuba&!* in Japanese (A1–A2 / JLPT N5–N4)](https://contextcat.app/books/yotsuba-japanese) and [*Harry Potter y la piedra filosofal* in Spanish (B1–B2)](https://contextcat.app/books/harry-potter-spanish).
- **[Free Spanish Short Stories (A1–B2) with Translation](https://contextcat.app/read/spanish-short-stories)** — Read graded Spanish stories in the browser with tap-to-explain word meanings.

## Glama MCP Server Listing

[![ContextCat Stories MCP server – quality and maintenance score on Glama](https://glama.ai/mcp/servers/leonvarga-dev/contextcat-stories-mcp/badges/card.svg)](https://glama.ai/mcp/servers/leonvarga-dev/contextcat-stories-mcp)

View [ContextCat Stories MCP on Glama](https://glama.ai/mcp/servers/leonvarga-dev/contextcat-stories-mcp) to:

- browse the server's tools and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

## License

MIT — see [LICENSE](./LICENSE).
