import { readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const releaseIds = Object.freeze([
  'architecture', 'backend-engineering', 'code-review', 'debugging',
  'frontend-engineering', 'onboarding', 'planning', 'product-discovery',
  'qa-engineering', 'scaffold', 'start', 'ui-ux-design',
]);

export function isInside(root, file) {
  const path = relative(root, file);
  return path !== '..' && !path.startsWith('..' + sep) && !isAbsolute(path);
}

export function skillFolders(root) {
  return readdirSync(join(root, 'skills'), { withFileTypes: true })
    .filter(entry => entry.name !== '.' && !entry.name.startsWith('.') &&
      (entry.isDirectory() || entry.isSymbolicLink()))
    .map(entry => entry.name)
    .sort();
}

export function readSourceFile(root, file) {
  if (!isInside(root, file) || !isInside(realpathSync(root), realpathSync(file))) {
    throw new Error('path is outside the source root');
  }
  if (!statSync(file).isFile()) throw new Error('expected a file');
  return readFileSync(file);
}

// Resource links use inline Markdown with URI-encoded spaces or angle brackets.
export function resourceLinks(markdown) {
  const links = [];
  let fence;
  let offset = 0;
  for (const line of markdown.match(/.*(?:\n|$)/g)) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line.trimEnd());
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) {
        fence = undefined;
      }
    } else if (!fence) {
      const pattern = /\[[^\]\r\n]*\]\((?:<([^>\r\n]+)>|([^()\s]+))(?:[ \t]+["'][^"'\r\n]*["'])?[ \t]*\)/g;
      for (const match of line.matchAll(pattern)) {
        const target = match[1] ?? match[2];
        if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#|\?)/i.test(target)) continue;
        const start = offset + match.index + match[0].indexOf('](') + (match[1] ? 3 : 2);
        links.push({ target, start, end: start + target.length });
      }
    }
    offset += line.length;
  }
  return links;
}

export function resolveResource(file, target) {
  const [path] = target.split(/[?#]/, 1);
  const decoded = decodeURIComponent(path);
  if (isAbsolute(decoded) || decoded.startsWith('/') || /^[a-z]:/i.test(decoded)) {
    throw new Error('expected a relative resource path');
  }
  return resolve(dirname(file), decoded);
}

export function checkSource(root, { expectedIds } = {}) {
  root = resolve(root);
  const issues = [];
  const names = new Set();
  const visited = new Set();
  let folders;
  try {
    folders = skillFolders(root);
  } catch (error) {
    return ['Cannot read skills directory: ' + error.message];
  }

  function visit(file, entryId) {
    if (!entryId && visited.has(file)) return;
    const label = relative(root, file);
    const markdown = readSourceFile(root, file).toString('utf8');
    visited.add(file);

    if (entryId) {
      const frontmatter = /^\uFEFF?---\r?\n([\s\S]*?)^---[ \t]*\r?$/m.exec(markdown);
      const fields = frontmatter?.index === 0 ? frontmatter[1] : '';
      const name = /^name:[ \t]*(.+)$/m.exec(fields)?.[1].trim().replace(/^(['"])(.*)\1$/, '$2');
      const description = /^description:[ \t]*(.*(?:\r?\n[ \t]+[^\r\n]+)*)$/m.exec(fields)?.[1].trim();
      if (!name) issues.push(label + ': missing name');
      else {
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64) {
          issues.push(label + ': invalid skill name ' + name);
        }
        if (name !== entryId) issues.push(label + ': name must match folder, found ' + name);
        if (names.has(name)) issues.push(label + ': duplicate skill ID ' + name);
        names.add(name);
      }
      if (!description || /^(?:["']{2}|[|>][-+]?)$/.test(description)) {
        issues.push(label + ': missing description');
      }
    }

    for (const { target } of resourceLinks(markdown)) {
      try {
        const asset = resolveResource(file, target);
        if (/\.md$/i.test(asset)) visit(asset);
        else readSourceFile(root, asset);
      } catch (error) {
        issues.push(label + ': cannot load ' + target + ' (' + error.message + ')');
      }
    }
  }

  for (const id of folders) {
    const file = join(root, 'skills', id, 'SKILL.md');
    try {
      visit(file, id);
    } catch (error) {
      issues.push(relative(root, file) + ': ' + error.message);
    }
  }
  if (expectedIds) {
    for (const id of expectedIds) if (!names.has(id)) issues.push('Missing skill ID: ' + id);
    for (const id of names) if (!expectedIds.includes(id)) issues.push('Unexpected skill ID: ' + id);
  }
  return issues;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const root = args.find(arg => !arg.startsWith('--')) ?? '.';
  const issues = checkSource(root, { expectedIds: args.includes('--release') ? releaseIds : undefined });
  if (issues.length) {
    console.error(issues.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('Skill source passed.');
  }
}
