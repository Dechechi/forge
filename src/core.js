import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MOD_DIR = path.join(ROOT, 'modules');
const LANG_DIR = path.join(ROOT, 'languages');
const MANIFEST = '.claude/forge/manifest.json';
const BLOCO_INICIO = '<!-- forge:inicio -->';
const BLOCO_FIM = '<!-- forge:fim -->';

export const readJSON = (file, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
};

const writeFile = (file, content, mode) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  if (mode) fs.chmodSync(file, mode);
};

export const hoje = () => new Date().toLocaleDateString('sv-SE');

export function listModules() {
  return fs
    .readdirSync(MOD_DIR)
    .filter((d) => fs.existsSync(path.join(MOD_DIR, d, 'module.json')))
    .map((d) => ({ id: d, dir: path.join(MOD_DIR, d), ...readJSON(path.join(MOD_DIR, d, 'module.json'), {}) }))
    .sort((a, b) => (a.ordem ?? 50) - (b.ordem ?? 50));
}

export function listLangs() {
  return fs
    .readdirSync(LANG_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => readJSON(path.join(LANG_DIR, f)))
    .sort((a, b) => a.nome.localeCompare(b.nome));
}

export function getLang(id) {
  if (!id || id === 'sugerir' || id === 'a-definir') return null;
  const lang = listLangs().find((l) => l.id === id || (l.aliases || []).includes(id));
  if (!lang) {
    throw new Error(`linguagem desconhecida: ${id}. Disponíveis: ${listLangs().map((l) => l.id).join(', ')}`);
  }
  return lang;
}

export function resolveModules(names) {
  const all = listModules();
  const byId = Object.fromEntries(all.map((m) => [m.id, m]));
  const want = new Set();
  const add = (id) => {
    if (want.has(id)) return;
    const mod = byId[id];
    if (!mod) throw new Error(`módulo desconhecido: ${id}. Disponíveis: ${all.map((m) => m.id).join(', ')}`);
    (mod.requer || []).forEach(add);
    want.add(id);
  };
  add('core');
  for (const n of names) {
    if (n === 'completo') all.forEach((m) => add(m.id));
    else add(n);
  }
  return all.filter((m) => want.has(m.id));
}

function detectarGerenciador(dir) {
  const tem = (f) => fs.existsSync(path.join(dir, f));
  if (tem('pnpm-lock.yaml')) return { PM: 'pnpm', PMX: 'pnpm exec' };
  if (tem('yarn.lock')) return { PM: 'yarn', PMX: 'yarn' };
  if (tem('bun.lockb') || tem('bun.lock')) return { PM: 'bun', PMX: 'bunx' };
  return { PM: 'npm', PMX: 'npx' };
}

export function buildVars(dir, manifest, lang) {
  const gm = detectarGerenciador(dir);
  const sub = (s) => (s || '').replaceAll('{{PM}}', gm.PM).replaceAll('{{PMX}}', gm.PMX);
  const c = lang?.comandos || {};
  return {
    PROJETO: manifest.projeto,
    DATA: hoje(),
    LANG_ID: lang?.id || 'a-definir',
    LINGUAGEM: lang?.nome || 'a definir (rode /kickoff para escolher com o Claude)',
    CMD_TEST: sub(c.test),
    CMD_LINT: sub(c.lint),
    CMD_TYPECHECK: sub(c.typecheck),
    CMD_FORMAT: sub(c.format),
    EXTENSOES: (lang?.extensoes || []).join(' '),
    GLOBS: (lang?.globs || []).map((g) => `  - "${g}"`).join('\n'),
    CONVENCOES: (lang?.convencoes || []).map((x) => `- ${x}`).join('\n'),
    ALLOW: (lang?.allow || []).map(sub),
  };
}

export const render = (text, vars) =>
  text.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => (k in vars && typeof vars[k] === 'string' ? vars[k] : m));

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

// "dot_claude/x" no pacote vira ".claude/x" no projeto (npm às vezes ignora pastas com ponto)
const destino = (rel) =>
  rel
    .split(path.sep)
    .map((s) => (s.startsWith('dot_') ? `.${s.slice(4)}` : s))
    .join(path.sep);

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

export function deepMerge(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) {
    const seen = new Set(a.map((x) => JSON.stringify(x)));
    return [...a, ...b.filter((x) => !seen.has(JSON.stringify(x)))];
  }
  if (isObj(a) && isObj(b)) {
    const out = { ...a };
    for (const k of Object.keys(b)) out[k] = k in a ? deepMerge(a[k], b[k]) : b[k];
    return out;
  }
  return a === undefined ? b : a; // valor do usuário vence
}

function mergeJsonFile(file, fragment) {
  const atual = readJSON(file, {});
  writeFile(file, `${JSON.stringify(deepMerge(atual, fragment), null, 2)}\n`);
}

function appendGitignore(dir, linhas) {
  if (!linhas?.length) return;
  const file = path.join(dir, '.gitignore');
  const atual = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const existentes = new Set(atual.split(/\r?\n/).map((l) => l.trim()));
  const novas = linhas.filter((l) => !existentes.has(l));
  if (!novas.length) return;
  const sep = atual && !atual.endsWith('\n') ? '\n' : '';
  const cab = atual.includes('# forge') ? '' : '\n# forge\n';
  fs.writeFileSync(file, `${atual}${sep}${cab}${novas.join('\n')}\n`);
}

export function installModule(mod, ctx) {
  const res = { criados: [], pulados: [], pendentes: [] };
  const filesDir = path.join(mod.dir, 'files');
  if (fs.existsSync(filesDir)) {
    for (const src of walk(filesDir)) {
      const relModelo = path.relative(filesDir, src);
      if (relModelo.includes('{{LANG_ID}}') && !ctx.lang) {
        res.pendentes.push(destino(relModelo));
        continue;
      }
      const rel = render(destino(relModelo), ctx.vars);
      const dest = path.join(ctx.dir, rel);
      if (fs.existsSync(dest) && !ctx.force) {
        res.pulados.push(rel);
        continue;
      }
      const conteudo = render(fs.readFileSync(src, 'utf8'), ctx.vars);
      writeFile(dest, conteudo, rel.endsWith('.sh') ? 0o755 : undefined);
      res.criados.push(rel);
    }
  }
  const settings = path.join(mod.dir, 'settings.json');
  if (fs.existsSync(settings)) {
    mergeJsonFile(path.join(ctx.dir, '.claude/settings.json'), JSON.parse(render(fs.readFileSync(settings, 'utf8'), ctx.vars)));
  }
  const mcp = path.join(mod.dir, 'mcp.json');
  if (fs.existsSync(mcp)) mergeJsonFile(path.join(ctx.dir, '.mcp.json'), readJSON(mcp, {}));
  appendGitignore(ctx.dir, mod.gitignore);
  return res;
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function updateClaudeMd(dir, mods, vars) {
  const file = path.join(dir, 'CLAUDE.md');
  let texto;
  if (fs.existsSync(file)) {
    texto = fs.readFileSync(file, 'utf8');
  } else {
    const base = path.join(MOD_DIR, 'core', 'CLAUDE.base.md');
    texto = render(fs.readFileSync(base, 'utf8'), vars);
  }
  const corpo = mods
    .map((m) => {
      const p = path.join(m.dir, 'claude-md.md');
      return fs.existsSync(p) ? render(fs.readFileSync(p, 'utf8'), vars).trim() : '';
    })
    .filter(Boolean)
    .join('\n\n');
  const bloco = `${BLOCO_INICIO}\n<!-- Gerado pelo forge: este bloco é refeito a cada "forge add" ou "forge lang". Escreva suas notas fora dele. -->\n\n${corpo}\n\n${BLOCO_FIM}`;
  const re = new RegExp(`${escapeRegex(BLOCO_INICIO)}[\\s\\S]*?${escapeRegex(BLOCO_FIM)}`);
  texto = re.test(texto) ? texto.replace(re, bloco) : `${texto.trimEnd()}\n\n${bloco}\n`;
  writeFile(file, texto);
}

function aspas(s) {
  return `'${String(s || '').replaceAll("'", "'\\''")}'`;
}

export function writeComandos(dir, vars) {
  const linhas = [
    '# Gerado pelo forge. "forge lang <id>" refaz este arquivo; ajuste à vontade.',
    `FORGE_LANG=${aspas(vars.LANG_ID)}`,
    `FORGE_EXT=${aspas(vars.EXTENSOES)}`,
    `CMD_TEST=${aspas(vars.CMD_TEST)}`,
    `CMD_LINT=${aspas(vars.CMD_LINT)}`,
    `CMD_TYPECHECK=${aspas(vars.CMD_TYPECHECK)}`,
    `CMD_FORMAT=${aspas(vars.CMD_FORMAT)}`,
    '',
  ];
  writeFile(path.join(dir, '.claude/forge/comandos.sh'), linhas.join('\n'));
}

export const readManifest = (dir) => readJSON(path.join(dir, MANIFEST), null);

export function writeManifest(dir, manifest) {
  writeFile(path.join(dir, MANIFEST), `${JSON.stringify(manifest, null, 2)}\n`);
}

export function install(dir, manifest, novos, { force = false } = {}) {
  const lang = getLang(manifest.linguagem);
  const vars = buildVars(dir, manifest, lang);
  const ctx = { dir, lang, vars, force };
  const total = { criados: [], pulados: [], pendentes: [] };
  for (const mod of novos) {
    const r = installModule(mod, ctx);
    total.criados.push(...r.criados);
    total.pulados.push(...r.pulados);
    total.pendentes.push(...r.pendentes);
  }
  if (lang && vars.ALLOW.length) {
    mergeJsonFile(path.join(dir, '.claude/settings.json'), { permissions: { allow: vars.ALLOW } });
  }
  const ids = new Set([...(manifest.modulos || []), ...novos.map((m) => m.id)]);
  manifest.modulos = listModules()
    .filter((m) => ids.has(m.id))
    .map((m) => m.id);
  manifest.atualizado_em = hoje();
  const instalados = listModules().filter((m) => ids.has(m.id));
  writeComandos(dir, vars);
  updateClaudeMd(dir, instalados, vars);
  writeManifest(dir, manifest);
  return { ...total, lang, instalados };
}

export function pluginsRecomendados(manifest) {
  const lang = getLang(manifest.linguagem);
  const out = [];
  for (const mod of listModules().filter((m) => manifest.modulos.includes(m.id))) {
    for (const p of mod.plugins || []) out.push({ ...p, origem: mod.id });
    for (const c of mod.instalar || []) out.push({ ...c, origem: mod.id });
  }
  if (lang?.lsp) {
    out.push({
      nome: lang.lsp,
      porque: `Erros de tipo ao vivo e navegação por símbolo em ${lang.nome}`,
      requer: lang.lsp_binario,
      origem: `linguagem ${lang.id}`,
    });
  }
  return out;
}

const temComando = (cmd) =>
  spawnSync(process.platform === 'win32' ? 'where' : 'which', [cmd], { stdio: 'ignore' }).status === 0;

export function doctor(dir) {
  const checks = [];
  const add = (ok, msg, dica) => checks.push({ ok, msg, dica });
  const major = Number(process.versions.node.split('.')[0]);
  add(major >= 18, `Node ${process.versions.node}`, 'Use Node 18 ou mais novo.');
  add(temComando('claude'), 'Claude Code no PATH', 'Instale o Claude Code: veja code.claude.com/docs.');
  add(temComando('git'), 'git instalado', 'Os hooks de status e o autopilot usam git.');
  add(temComando('jq'), 'jq instalado', process.platform === 'win32' ? 'Instale: winget install jqlang.jq (e abra um terminal novo).' : 'Os hooks leem JSON com jq: brew install jq ou apt install jq.');
  if (process.platform === 'win32') {
    const gitBash = [process.env.CLAUDE_CODE_GIT_BASH_PATH, 'C:\\Program Files\\Git\\bin\\bash.exe', `${process.env.LOCALAPPDATA}\\Programs\\Git\\bin\\bash.exe`]
      .filter(Boolean)
      .some((p) => fs.existsSync(p));
    add(gitBash, 'Git Bash encontrado (os hooks rodam nele)', 'Instale o Git for Windows (winget install Git.Git) ou defina CLAUDE_CODE_GIT_BASH_PATH.');
  }

  const manifest = readManifest(dir);
  add(!!manifest, 'Projeto iniciado pelo forge', 'Rode "forge init" nesta pasta.');
  if (!manifest) return checks;

  const settingsFile = path.join(dir, '.claude/settings.json');
  const settings = readJSON(settingsFile, null);
  add(!!settings, '.claude/settings.json é JSON válido', 'Corrija a sintaxe do arquivo.');
  for (const grupos of Object.values(settings?.hooks || {})) {
    for (const g of grupos) {
      for (const h of g.hooks || []) {
        const m = /\.claude\/hooks\/[\w.-]+/.exec(h.command || '');
        if (!m) continue;
        const f = path.join(dir, m[0]);
        let exec = false;
        try {
          fs.accessSync(f, fs.constants.X_OK);
          exec = true;
        } catch {}
        add(exec, `Hook ${m[0]} existe e é executável`, `chmod +x ${m[0]}`);
      }
    }
  }

  const claudeMd = path.join(dir, 'CLAUDE.md');
  if (fs.existsSync(claudeMd)) {
    const n = fs.readFileSync(claudeMd, 'utf8').split('\n').length;
    add(n <= 200, `CLAUDE.md com ${n} linhas`, 'Passou de 200 linhas: mova procedimentos para skills e regras de pasta para rules.');
  } else {
    add(false, 'CLAUDE.md existe', 'Rode "forge add core".');
  }

  if (manifest.modulos.includes('design')) {
    const imp = fs.existsSync(path.join(dir, '.claude/skills/impeccable')) || fs.existsSync(path.join(dir, '.agents/skills/impeccable'));
    add(imp, 'Skill Impeccable instalada', 'Rode "forge plugins --instalar" (ou npx impeccable install --providers=claude --scope=project --yes).');
    add(fs.existsSync(path.join(dir, 'DESIGN.md')), 'DESIGN.md existe', 'Rode /design-sistema no Claude Code para criar PRODUCT.md e DESIGN.md.');
  }
  const lang = getLang(manifest.linguagem);
  if (!lang) {
    add(false, 'Linguagem definida', 'Rode /kickoff no Claude Code ou "forge lang <id>".');
  } else {
    const vars = buildVars(dir, manifest, lang);
    for (const [nome, cmd] of [['teste', vars.CMD_TEST], ['typecheck', vars.CMD_TYPECHECK], ['lint', vars.CMD_LINT]]) {
      const bin = (cmd || '').split(' ')[0];
      if (bin) add(temComando(bin), `Comando de ${nome}: ${cmd}`, `"${bin}" não está no PATH; ajuste .claude/forge/comandos.sh.`);
    }
    if (lang.lsp_binario_cmd) {
      add(temComando(lang.lsp_binario_cmd), `Language server ${lang.lsp_binario_cmd}`, `Instale: ${lang.lsp_binario}`);
    }
  }
  return checks;
}
