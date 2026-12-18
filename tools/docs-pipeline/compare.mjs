#!/usr/bin/env node
// Compares docs pipeline runs of the same release, for example one run per model.
//
//   metrics  readability, lint and token usage per run  -> build/<release>/compare/{report.md, metrics.json}
//   blind    pages relabelled A, B, C (shuffled per feature) for blind scoring
//                                                       -> build/<release>/compare/blind/
//   unblind  reads blind/scores.csv and averages each criterion per run
//
// Runs are the ones made with `run.mjs ... --run <id>`: build/<release>/runs/<id>/<feature>/.
// Example:
//   node tools/docs-pipeline/compare.mjs metrics --release 8.2 --runs opus-medium,sonnet-medium,haiku-medium
//
// The readability numbers are rough, mechanical signals (English heuristics for syllables and
// sentences). They show differences between runs; they don't replace reading the pages.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(fs.readFileSync(path.join(HERE, 'config.json'), 'utf8'));

const [cmd, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith('--')) {
    const k = rest[i].slice(2);
    args[k] = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : true;
  }
}
function die(msg) { console.error(`error: ${msg}`); process.exit(1); }
function write(file, text) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); }

const release = String(args.release ?? Object.keys(config.releases)[0]);
if (!config.releases[release]) die(`Unknown release ${release}.`);
const runs = String(args.runs ?? '').split(',').map((s) => s.trim()).filter(Boolean);
const runDir = (id, feature) => path.join(HERE, 'build', release, 'runs', id, feature);
const outDir = path.join(HERE, 'build', release, 'compare');
const blindDir = path.join(outDir, 'blind');
const wantedFeatures = args.feature
  ? String(args.feature).split(',')
  : config.features.filter((f) => (f.addedIn ?? release) === release).map((f) => f.key);

// ---------- text analysis ----------
const SKIP_PAGES = new Set(['reference.md']); // generated from the inventory: identical across runs

function syllables(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const n = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '').match(/[aeiouy]{1,2}/g);
  return Math.max(1, n ? n.length : 1);
}

// Splits a page into the pieces the metrics count. Headings, tables and code are left out of the prose.
function analyse(md) {
  const body = md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').replace(/```[\s\S]*?```/g, ' ');
  const headings = { h2: 0, h3: 0 };
  let steps = 0;
  let bullets = 0;
  const sentences = [];
  for (let line of body.split(/\r?\n/)) {
    line = line.trim();
    if (!line || /^:::/.test(line) || /^\|/.test(line) || /^<span\b/.test(line)) continue;
    const h = line.match(/^(#{1,6})\s/);
    if (h) { if (h[1].length === 2) headings.h2++; if (h[1].length === 3) headings.h3++; continue; }
    if (/^\d+\.\s/.test(line)) steps++;
    else if (/^[-*+]\s/.test(line)) bullets++;
    line = line
      .replace(/^([-*+]|\d+\.)\s+/, '')
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/`([^`]*)`/g, '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/[*_]{1,3}([^*_\n]+)[*_]{1,3}/g, '$1')
      .replace(/\b(e\.g|i\.e|etc|vs)\./gi, '$1')
      .trim();
    if (!line) continue;
    for (const s of line.split(/(?<=[.!?])\s+(?=[A-Z"“(])/)) if (/[A-Za-z]/.test(s)) sentences.push(s);
  }
  let words = 0;
  let syl = 0;
  let longSentences = 0;
  for (const s of sentences) {
    const ws = s.match(/[A-Za-z0-9][\w'’-]*/g) ?? [];
    words += ws.length;
    for (const w of ws) syl += syllables(w);
    if (ws.length > 25) longSentences++;
  }
  return { words, sentences: sentences.length, syllables: syl, longSentences, steps, bullets, ...headings, beforeYouStart: /^##\s+Before you start/m.test(body) };
}

const ZERO = () => ({ pages: 0, howTos: 0, howTosWithPrereq: 0, words: 0, sentences: 0, syllables: 0, longSentences: 0, steps: 0, bullets: 0, h2: 0, h3: 0 });

function readability(t) {
  const wps = t.sentences ? t.words / t.sentences : 0;
  const spw = t.words ? t.syllables / t.words : 0;
  return {
    pages: t.pages,
    wordsPerPage: t.pages ? Math.round(t.words / t.pages) : 0,
    avgSentenceWords: +wps.toFixed(1),
    longSentencePct: t.sentences ? +((100 * t.longSentences) / t.sentences).toFixed(1) : 0,
    fleschReadingEase: t.words ? +(206.835 - 1.015 * wps - 84.6 * spw).toFixed(1) : 0,
    fleschKincaidGrade: t.words ? +(0.39 * wps + 11.8 * spw - 15.59).toFixed(1) : 0,
    stepsPerHowTo: t.howTos ? +(t.steps / t.howTos).toFixed(1) : 0,
    h2PerPage: t.pages ? +(t.h2 / t.pages).toFixed(1) : 0,
    howTosWithBeforeYouStart: `${t.howTosWithPrereq}/${t.howTos}`,
  };
}

function pagesOf(dir) {
  const pagesPath = path.join(dir, 'pages');
  if (!fs.existsSync(pagesPath)) return [];
  return fs.readdirSync(pagesPath).filter((n) => n.endsWith('.md') && !SKIP_PAGES.has(n)).sort();
}

// ---------- metrics ----------
const USAGE_FIELDS = ['input_tokens', 'output_tokens', 'thinking_tokens', 'cache_read_input_tokens', 'cache_creation_input_tokens', 'total_cost_usd', 'duration_ms', 'num_turns'];
const STAGES = ['writer', 'verifier', 'editor', 'principles'];

function lintCounts(id, feature) {
  const file = path.join(runDir(id, feature), 'lint-report.md');
  if (!fs.existsSync(file)) return null;
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/Errors: (\d+) · Warnings: (\d+)/);
  return m ? { errors: +m[1], warnings: +m[2], lines: text.split(/\r?\n/).filter((l) => /^- [✗⚠]/.test(l)) } : null;
}

// Reads one verify-report.md. Table layouts differ between models (4 or 5 columns), so a claim row is
// any table row with a cell that starts with a verdict word; the last cell is the basis.
const VERDICTS = ['supported', 'corrected', 'removed', 'unclear'];
function verifyStats(file) {
  if (!fs.existsSync(file)) return null;
  const text = fs.readFileSync(file, 'utf8');
  const rows = Object.fromEntries(VERDICTS.map((v) => [v, 0]));
  let n = 0;
  let cites = 0;
  let lineCites = 0;
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('|')) continue;
    const cells = line.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());
    const verdict = cells.map((c) => c.match(/^(supported|corrected|removed|unclear)\b/i)?.[1]?.toLowerCase()).find(Boolean);
    if (!verdict) continue;
    rows[verdict]++; n++;
    const basis = cells[cells.length - 1];
    const hasLine = /:\d+|\blines? \d+|~line \d+/.test(basis);
    // Models cite differently: some give file:line, others a file and function name.
    if (hasLine) lineCites++;
    if (hasLine || /\b[\w.-]+\.(?:jsx?|tsx?|py|java|json|ya?ml|mjs)\b/.test(basis)) cites++;
  }
  const m = text.match(/Claims checked:\s*(\d+)\s*·\s*supported[^:]*:\s*(\d+)\s*·\s*corrected:\s*(\d+)\s*·\s*removed:\s*(\d+)\s*·\s*unclear:\s*(\d+)/);
  return {
    rows, n, cites, lineCites,
    statedClaims: m ? +m[1] : null,
    // The verifier says it didn't read the code (for example, git access to the repos was refused).
    noCode: /code checked:?\s*none|access (was )?blocked|code (was|could) not be (read|checked)|not checked against code/i.test(text),
  };
}

async function metrics() {
  if (runs.length < 2) die('--runs needs at least two run ids, for example --runs opus-medium,sonnet-medium,haiku-medium');
  const features = wantedFeatures.filter((k) => runs.every((id) => fs.existsSync(runDir(id, k))));
  const skipped = wantedFeatures.filter((k) => !features.includes(k));
  if (!features.length) die(`No feature has a folder in every run (looked for ${wantedFeatures.join(', ')} in ${runs.join(', ')})`);

  if (!args['no-lint']) {
    for (const id of runs) spawnSync(process.execPath, [path.join(HERE, 'run.mjs'), 'lint', '--release', release, '--run', id], { encoding: 'utf8' }); // exit code is non-zero on errors; the report is what we read
  }

  const result = {};
  for (const id of runs) {
    const tot = ZERO();
    const usage = { total: Object.fromEntries(USAGE_FIELDS.map((k) => [k, 0])), byStage: {}, models: new Set(), efforts: new Set(), complete: true };
    const lint = { errors: 0, warnings: 0, lines: [], missing: 0 };
    const verify = { reports: 0, missing: [], noCode: [], n: 0, cites: 0, lineCites: 0, rows: Object.fromEntries(VERDICTS.map((v) => [v, 0])), summaryMismatch: [] };
    const perFeature = {};
    for (const k of features) {
      const dir = runDir(id, k);
      const ft = ZERO();
      for (const name of pagesOf(dir)) {
        const a = analyse(fs.readFileSync(path.join(dir, 'pages', name), 'utf8'));
        for (const key of ['words', 'sentences', 'syllables', 'longSentences', 'steps', 'bullets', 'h2', 'h3']) ft[key] += a[key];
        ft.pages++;
        if (name !== 'index.md') { ft.howTos++; if (a.beforeYouStart) ft.howTosWithPrereq++; }
      }
      for (const key of Object.keys(ft)) tot[key] += ft[key];
      perFeature[k] = readability(ft);

      const uf = path.join(dir, 'usage.json');
      if (fs.existsSync(uf)) {
        const u = JSON.parse(fs.readFileSync(uf, 'utf8'));
        usage.models.add(u.meta?.model); usage.efforts.add(u.meta?.effort);
        for (const stage of STAGES) {
          const s = u.stages?.[stage];
          if (!s) { usage.complete = false; continue; }
          usage.byStage[stage] ??= Object.fromEntries(USAGE_FIELDS.map((f) => [f, 0]));
          for (const f of USAGE_FIELDS) { usage.total[f] += s[f] ?? 0; usage.byStage[stage][f] += s[f] ?? 0; }
        }
      } else usage.complete = false;

      const vs = verifyStats(path.join(dir, 'verify-report.md'));
      if (!vs) verify.missing.push(k);
      else {
        verify.reports++; verify.n += vs.n; verify.cites += vs.cites; verify.lineCites += vs.lineCites;
        for (const v of VERDICTS) verify.rows[v] += vs.rows[v];
        if (vs.noCode) verify.noCode.push(k);
        if (vs.statedClaims !== null && vs.statedClaims !== vs.n) verify.summaryMismatch.push(`${k} (summary ${vs.statedClaims}, rows ${vs.n})`);
      }

      const l = lintCounts(id, k);
      if (l) { lint.errors += l.errors; lint.warnings += l.warnings; lint.lines.push(...l.lines.map((x) => `${id}: ${x}`)); } else lint.missing++;
    }
    result[id] = { readability: readability(tot), perFeature, usage: { ...usage, models: [...usage.models], efforts: [...usage.efforts] }, lint, verify };
  }
  write(path.join(outDir, 'metrics.json'), JSON.stringify({ release, runs, features, skipped, result }, null, 2) + '\n');
  write(path.join(outDir, 'report.md'), report(features, skipped, result));
  console.log(fs.readFileSync(path.join(outDir, 'report.md'), 'utf8'));
  console.log(`Written to ${path.relative(process.cwd(), outDir)}/{report.md,metrics.json}`);
}

const n = (x) => Number(x).toLocaleString('en-US');
const usd = (x) => `$${x.toFixed(2)}`;
const mins = (ms) => (ms / 60000).toFixed(1);
// Columns after the first `textCols` are numbers and align right.
const table = (head, rows, textCols = 1) => [`| ${head.join(' | ')} |`, `| ${head.map((_, i) => (i < textCols ? '---' : '---:')).join(' | ')} |`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');

function report(features, skipped, result) {
  const ids = Object.keys(result);
  const out = [`# Docs pipeline model comparison: release ${release}`, '', `Features compared: ${features.join(', ')}${skipped.length ? ` (left out, not in every run: ${skipped.join(', ')})` : ''}.`, ''];

  out.push('## Runs', '', table(['Run', 'Model', 'Effort', 'All 4 stages recorded'], ids.map((id) => {
    const u = result[id].usage;
    return [id, u.models.join(', ') || '?', u.efforts.join(', ') || '?', u.complete ? 'yes' : '**no: totals are partial**'];
  }), 4), '');

  out.push('## Token usage and cost', '', 'Output includes thinking. Input is the uncached part; cache read and cache write are the cached parts of what the model was sent. Cost is as reported by the CLI and includes cache pricing.', '');
  out.push(table(['Run', 'Output', 'of which thinking', 'Input', 'Cache read', 'Cache write', 'Cost', 'Minutes', 'Turns'], ids.map((id) => {
    const t = result[id].usage.total;
    return [id, n(t.output_tokens), n(t.thinking_tokens), n(t.input_tokens), n(t.cache_read_input_tokens), n(t.cache_creation_input_tokens), usd(t.total_cost_usd), mins(t.duration_ms), n(t.num_turns)];
  })), '');
  out.push('### Cost and output tokens by stage', '', table(['Run', ...STAGES.map((s) => `${s}`)], ids.map((id) => [id, ...STAGES.map((s) => {
    const x = result[id].usage.byStage[s];
    return x ? `${usd(x.total_cost_usd)} · ${n(x.output_tokens)} out` : '–';
  })])), '');

  out.push('## Readability (all pages except the generated reference page)', '', 'Higher Flesch reading ease is easier; lower Flesch-Kincaid grade is easier. Shorter sentences and fewer long ones usually read better in a user guide.', '');
  const rk = ['pages', 'wordsPerPage', 'avgSentenceWords', 'longSentencePct', 'fleschReadingEase', 'fleschKincaidGrade', 'stepsPerHowTo', 'h2PerPage', 'howTosWithBeforeYouStart'];
  const rl = ['Pages', 'Words/page', 'Words/sentence', '% sentences over 25 words', 'Flesch ease', 'FK grade', 'Steps/how-to', 'H2/page', 'How-tos with "Before you start"'];
  out.push(table(['Run', ...rl], ids.map((id) => [id, ...rk.map((k) => result[id].readability[k])])), '');
  out.push('### FK grade by feature', '', table(['Feature', ...ids], features.map((k) => [k, ...ids.map((id) => result[id].perFeature[k].fleschKincaidGrade)])), '');

  out.push('## Verification (from each run\'s verify-report.md)', '', 'Claims are the rows of each report\'s table. "Cites code" is the share of rows whose basis names a source file or a line, and "with line" the share that give a line number; both show the verifier read the code, not that it was right. More corrections can mean a better verifier or a weaker writer: this table can\'t tell which.', '');
  const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : '–');
  out.push(table(['Run', 'Reports', 'Claims', 'Supported', 'Corrected', 'Removed', 'Unclear', 'Cites code', 'with line'], ids.map((id) => {
    const v = result[id].verify;
    return [id, `${v.reports}/${features.length}`, v.n, v.rows.supported, v.rows.corrected, v.rows.removed, v.rows.unclear, pct(v.cites, v.n), pct(v.lineCites, v.n)];
  })), '');
  const warns = ids.flatMap((id) => {
    const v = result[id].verify;
    return [
      ...(v.noCode.length ? [`- **${id}: the verifier did not read the code** for ${v.noCode.join(', ')}. Its "supported" verdicts rest on the brief alone, so its cost and time are not comparable with runs that read code.`] : []),
      ...(v.missing.length ? [`- ${id}: no verify-report.md for ${v.missing.join(', ')}.`] : []),
      ...(v.summaryMismatch.length ? [`- ${id}: the report's own claim count differs from its table for ${v.summaryMismatch.join('; ')}.`] : []),
    ];
  });
  if (warns.length) out.push(...warns, '');

  out.push('## Lint', '', args['no-lint'] ? 'Lint was not run (`--no-lint`).' : table(['Run', 'Errors', 'Warnings', 'Features without a lint report'], ids.map((id) => [id, result[id].lint.errors, result[id].lint.warnings, result[id].lint.missing])), '');
  const lines = ids.flatMap((id) => result[id].lint.lines);
  if (lines.length) out.push('<details><summary>Lint messages</summary>', '', ...lines, '', '</details>', '');
  out.push('## Not measured here', '', '- Accuracy: the verification table counts what each verifier did, not whether it was right. Read each run\'s `verify-report.md` and `review-notes.md` (held-back behaviour, open questions, design principles findings), and spot-check "supported" claims against the code.', '- Clarity, voice and task focus: use `blind` and `unblind` to score pages without knowing the model.', '');
  return out.join('\n');
}

// ---------- blind scoring ----------
const CRITERIA = ['clarity', 'voice', 'task_orientation', 'accuracy'];

async function blind() {
  if (runs.length < 2) die('--runs needs at least two run ids');
  const features = wantedFeatures.filter((k) => runs.every((id) => fs.existsSync(runDir(id, k))));
  if (!features.length) die('No feature has a folder in every run');
  if (fs.existsSync(blindDir) && !args.force) die(`${path.relative(process.cwd(), blindDir)} exists (it may hold your scores); pass --force to replace it`);
  fs.rmSync(blindDir, { recursive: true, force: true });
  const labels = runs.map((_, i) => String.fromCharCode(65 + i));
  const key = {};
  const sheet = ['feature,label,rater,' + CRITERIA.join(',') + ',notes'];
  for (const k of features) {
    // Fisher-Yates with a crypto source, so the order can't be guessed from the run order.
    const order = [...runs];
    for (let i = order.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [order[i], order[j]] = [order[j], order[i]]; }
    key[k] = Object.fromEntries(order.map((id, i) => [labels[i], id]));
    order.forEach((id, i) => {
      const dest = path.join(blindDir, k, labels[i]);
      for (const name of pagesOf(runDir(id, k))) write(path.join(dest, name), fs.readFileSync(path.join(runDir(id, k), 'pages', name), 'utf8'));
      sheet.push(`${k},${labels[i]},,${CRITERIA.map(() => '').join(',')},`);
    });
  }
  write(path.join(blindDir, 'scores.csv'), sheet.join('\n') + '\n');
  write(path.join(outDir, 'blind-key.json'), JSON.stringify(key, null, 2) + '\n'); // outside blind/, so sharing that folder doesn't share the key
  write(path.join(blindDir, 'README.md'), [
    '# Blind scoring', '',
    'For each feature there is one folder per label (A, B, C). Read the pages in each, then fill in `scores.csv`: one row per feature and label, scores 1 (poor) to 5 (excellent), notes optional (no commas).', '',
    '- **clarity**: could a first-time user follow it without guessing?',
    '- **voice**: plain, direct, free of filler and marketing words.',
    '- **task_orientation**: do how-to pages let you do the task, in order, with what you need up front?',
    '- **accuracy**: do the steps and names match the product (check against the app or the brief)?', '',
    'Score every label for a feature before moving to the next, and don\'t open `../blind-key.json` until you are done. Several raters can each add rows with their own name in `rater`.', '',
  ].join('\n'));
  console.log(`✓ ${features.length} feature(s) relabelled -> ${path.relative(process.cwd(), blindDir)}\n  fill in scores.csv, then: node tools/docs-pipeline/compare.mjs unblind --release ${release}`);
}

async function unblind() {
  const keyFile = path.join(outDir, 'blind-key.json');
  const scoreFile = path.join(blindDir, 'scores.csv');
  if (!fs.existsSync(keyFile) || !fs.existsSync(scoreFile)) die('Run `blind` first, and fill in scores.csv');
  const key = JSON.parse(fs.readFileSync(keyFile, 'utf8'));
  const [, ...lines] = fs.readFileSync(scoreFile, 'utf8').split(/\r?\n/).filter(Boolean);
  const acc = {};
  let used = 0;
  for (const line of lines) {
    const [feature, label, , ...vals] = line.split(',');
    const id = key[feature]?.[label];
    if (!id) continue;
    const scores = vals.slice(0, CRITERIA.length).map((v) => (v.trim() === '' ? NaN : Number(v)));
    if (scores.some((s) => Number.isNaN(s))) continue;
    used++;
    acc[id] ??= Object.fromEntries(CRITERIA.map((c) => [c, []]));
    CRITERIA.forEach((c, i) => acc[id][c].push(scores[i]));
  }
  if (!used) die('scores.csv has no completely filled rows');
  const mean = (a) => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(2);
  const ids = Object.keys(acc);
  const text = [`# Blind scores by run: release ${release}`, '', `${used} fully scored rows.`, '', table(['Run', ...CRITERIA, 'overall'], ids.map((id) => [id, ...CRITERIA.map((c) => mean(acc[id][c])), mean(CRITERIA.flatMap((c) => acc[id][c]))])), ''].join('\n');
  write(path.join(outDir, 'blind-scores.md'), text);
  console.log(text);
}

const commands = { metrics, blind, unblind };
if (!commands[cmd]) {
  console.log('usage: node tools/docs-pipeline/compare.mjs <metrics|blind|unblind> --release 8.2 --runs opus-medium,sonnet-medium,haiku-medium [--feature a,b] [--no-lint] [--force]');
  process.exit(cmd ? 1 : 0);
}
await commands[cmd]();
