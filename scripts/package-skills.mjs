import { lstat, mkdir, mkdtemp, readdir, realpath, rename, rm, rmdir, writeFile } from 'node:fs/promises';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSource, isInside, readSourceFile, resolveResource, resourceLinks, skillFolders } from './check-source.mjs';

const hosts = new Set(['portable', 'antigravity', 'opencode', 'codex', 'claude']);

function codexMetadata(id, implicit) {
  const label = id === 'start' ? 'Start application work' : id.replaceAll('-', ' ');
  return [
    'interface:',
    '  display_name: ' + JSON.stringify(label[0].toUpperCase() + label.slice(1)),
    '  short_description: ' + JSON.stringify(id === 'start'
      ? 'Build or maintain web and mobile apps'
      : 'Application workflow: ' + label),
    'policy:',
    '  allow_implicit_invocation: ' + implicit,
    '',
  ].join('\n');
}

async function physicalPath(path) {
  try {
    return await realpath(path);
  } catch (error) {
    const parent = dirname(path);
    if (error.code !== 'ENOENT' || parent === path) throw error;
    return join(await physicalPath(parent), basename(path));
  }
}

async function destinationExists(outputRoot) {
  try {
    const entry = await lstat(outputRoot);
    if (!entry.isDirectory() || (await readdir(outputRoot)).length) {
      throw new Error('Destination must be absent or empty: ' + outputRoot);
    }
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

export async function packageSkills({ sourceRoot, outputRoot, skillId, host = 'portable' }) {
  if (!hosts.has(host)) throw new Error('Unknown host: ' + host);
  sourceRoot = await realpath(sourceRoot);
  outputRoot = resolve(outputRoot);
  const sourceSkills = join(sourceRoot, 'skills');
  const physicalOutput = await physicalPath(outputRoot);
  if (isInside(sourceSkills, physicalOutput) || isInside(physicalOutput, sourceRoot)) {
    throw new Error('Destination must be separate from canonical skill sources.');
  }
  const emptyDestination = await destinationExists(outputRoot);
  const native = host === 'codex' || host === 'claude';
  const folders = skillFolders(sourceRoot);
  if (skillId !== undefined && !folders.includes(skillId)) throw new Error('Unknown skill: ' + skillId);
  const selected = skillId === undefined ? folders : [skillId];
  if (!selected.length) throw new Error('No skills found in ' + sourceSkills);
  if (skillId === undefined) {
    const issues = checkSource(sourceRoot);
    if (issues.length) throw new Error(issues.join('\n'));
  }
  const files = new Map();
  for (const id of selected) {
    const entry = join(sourceSkills, id, 'SKILL.md');
    const installDir = native ? join('skills', id) : id;
    const implicit = skillId !== undefined || id === 'start';
    const visited = new Set();

    function installedPath(file) {
      if (!isInside(sourceRoot, file)) throw new Error('path is outside the source root');
      if (file === entry) return join(installDir, 'SKILL.md');
      if (isInside(dirname(entry), file)) return join(installDir, relative(dirname(entry), file));
      return join(installDir, 'support', relative(sourceRoot, file));
    }

    function collect(file) {
      if (visited.has(file)) return;
      const destination = installedPath(file);
      const content = readSourceFile(sourceRoot, file);
      visited.add(file);
      if (!/\.md$/i.test(file)) {
        files.set(destination, content);
        return;
      }
      let generated = content.toString('utf8');
      for (const { target, start, end } of resourceLinks(generated).reverse()) {
        try {
          const asset = resolveResource(file, target);
          const assetDestination = installedPath(asset);
          collect(asset);
          const suffix = target.match(/[?#].*$/)?.[0] ?? '';
          const link = relative(dirname(destination), assetDestination)
            .split(sep).map(encodeURIComponent).join('/') + suffix;
          generated = generated.slice(0, start) + link + generated.slice(end);
        } catch (error) {
          throw new Error(relative(sourceRoot, file) + ': cannot package ' + target + ' (' + error.message + ')');
        }
      }
      if (file === entry && host === 'opencode' && !implicit) {
        generated = generated.replace(/^(\uFEFF?---\r?\n[\s\S]*?)^---([ \t]*\r?)$/m,
          '$1metadata:\n  opencode/autoinvoke: false\n---$2');
      }
      files.set(destination, generated);
    }

    collect(entry);
    if (host === 'codex') files.set(join(installDir, 'agents', 'openai.yaml'), codexMetadata(id, implicit));
  }

  if (native) {
    const manifest = join('.' + host + '-plugin', 'plugin.json');
    files.set(manifest, readSourceFile(sourceRoot, join(sourceRoot, manifest)));
  }

  await mkdir(dirname(outputRoot), { recursive: true });
  const staged = await mkdtemp(join(dirname(outputRoot), '.startup-package-'));
  try {
    for (const [path, data] of files) {
      const file = join(staged, path);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, data, { flag: 'wx' });
    }
    if (emptyDestination) await rmdir(outputRoot);
    await rename(staged, outputRoot);
  } finally {
    // The staging path is uniquely created under the destination's parent.
    await rm(staged, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [host, outputRoot, skillId, ...extra] = process.argv.slice(2);
  if (!host || !outputRoot || extra.length) {
    console.error('Usage: node scripts/package-skills.mjs <codex|claude|antigravity|opencode|portable> <destination> [skill-id]');
    process.exitCode = 1;
  } else {
    try {
      const sourceRoot = fileURLToPath(new URL('../', import.meta.url));
      await packageSkills({ sourceRoot, outputRoot, skillId, host });
      console.log('Packaged ' + (skillId ?? 'startup-skills') + ' for ' + host + ' at ' + resolve(outputRoot));
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
