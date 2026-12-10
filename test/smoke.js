// Teste de fumaça: instala o forge num projeto temporário e confere o essencial.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bin = path.join(raiz, 'bin/forge.js');
const forge = (dir, ...args) => execFileSync('node', [bin, ...args, '--dir', dir], { encoding: 'utf8' });
const tmp = (nome) => fs.mkdtempSync(path.join(os.tmpdir(), `forge-${nome}-`));
const ler = (dir, f) => fs.readFileSync(path.join(dir, f), 'utf8');
const existe = (dir, f) => fs.existsSync(path.join(dir, f));
let ok = 0;
const teste = (nome, fn) => {
  fn();
  ok += 1;
  console.log(`✔ ${nome}`);
};

const a = tmp('ts');
execFileSync('git', ['init', '-q'], { cwd: a });
fs.writeFileSync(path.join(a, 'pnpm-lock.yaml'), '');
fs.writeFileSync(path.join(a, '.gitignore'), 'node_modules\n');
fs.mkdirSync(path.join(a, '.claude'), { recursive: true });
fs.writeFileSync(path.join(a, '.claude/settings.json'), JSON.stringify({ model: 'opus', permissions: { allow: ['Bash(make *)'] } }));
forge(a, 'init', '-y', '--nome', 'demo', '--lang', 'typescript', '--modulos', 'completo');

teste('cria agentes, skills e hooks', () => {
  for (const f of [
    '.claude/agents/arquiteto.md',
    '.claude/agents/estrategista-negocio.md',
    '.claude/agents/engenheiro-typescript.md',
    '.claude/agents/produto.md',
    '.claude/skills/spec/SKILL.md',
    '.claude/skills/autopilot/SKILL.md',
    '.claude/skills/kickoff/SKILL.md',
    '.claude/rules/typescript.md',
    'docs/adr/0001-registrar-decisoes.md',
    'docs/ROADMAP.md',
  ]) assert.ok(existe(a, f), f);
  fs.accessSync(path.join(a, '.claude/hooks/proteger-arquivos.sh'), fs.constants.X_OK);
});

teste('mescla settings sem perder o que o usuário tinha', () => {
  const s = JSON.parse(ler(a, '.claude/settings.json'));
  assert.equal(s.model, 'opus');
  assert.ok(s.permissions.allow.includes('Bash(make *)'));
  assert.ok(s.permissions.allow.includes('Bash(pnpm test)'));
  assert.ok(s.permissions.deny.includes('Read(./.env)'));
  assert.equal(s.hooks.Stop.length, 2);
  for (const grupos of Object.values(s.hooks)) for (const g of grupos) for (const h of g.hooks) assert.equal(h.shell, 'bash');
  assert.ok(s.hooks.SessionStart && s.hooks.PreToolUse && s.hooks.PostToolUse);
});

teste('usa o gerenciador de pacotes do projeto', () => {
  assert.match(ler(a, '.claude/forge/comandos.sh'), /CMD_TYPECHECK='pnpm exec tsc --noEmit'/);
  assert.match(ler(a, 'CLAUDE.md'), /`pnpm test`/);
});

teste('renderiza variáveis e não deixa placeholders', () => {
  const agente = ler(a, '.claude/agents/engenheiro-typescript.md');
  assert.match(agente, /TypeScript \/ Node/);
  for (const f of ['CLAUDE.md', '.claude/agents/engenheiro-typescript.md', '.claude/rules/typescript.md', 'docs/adr/README.md']) {
    assert.doesNotMatch(ler(a, f), /\{\{[A-Z_]+\}\}/, f);
  }
});

teste('gitignore recebe só as linhas novas', () => {
  const g = ler(a, '.gitignore');
  assert.match(g, /node_modules/);
  assert.match(g, /CLAUDE\.local\.md/);
  forge(a, 'add', 'autopilot', '--force');
  assert.equal(ler(a, '.gitignore').split('CLAUDE.local.md').length, 2);
});

teste('bloco do CLAUDE.md é refeito sem apagar notas do usuário', () => {
  const f = path.join(a, 'CLAUDE.md');
  fs.writeFileSync(f, ler(a, 'CLAUDE.md').replace('## Notas do projeto', '## Notas do projeto\n\nMINHA NOTA'));
  forge(a, 'lang', 'typescript');
  const c = ler(a, 'CLAUDE.md');
  assert.match(c, /MINHA NOTA/);
  assert.equal(c.split('<!-- forge:inicio -->').length, 2);
});

const b = tmp('sugerir');
forge(b, 'init', '-y', '--nome', 'novo', '--lang', 'sugerir', '--modulos', 'core,engenharia');
teste('sem linguagem, adia os arquivos da linguagem', () => {
  assert.ok(!existe(b, '.claude/agents/engenheiro-a-definir.md'));
  assert.ok(existe(b, '.claude/agents/auditor-seguranca.md'));
  forge(b, 'lang', 'python');
  assert.ok(existe(b, '.claude/agents/engenheiro-python.md'));
  assert.match(ler(b, '.claude/forge/comandos.sh'), /uv run pytest/);
  assert.equal(JSON.parse(ler(b, '.claude/forge/manifest.json')).linguagem, 'python');
});

teste('módulo design instala designer-ux, skills, rule e recomenda o Impeccable', () => {
  for (const f of ['.claude/agents/designer-ux.md', '.claude/skills/design-review/SKILL.md', '.claude/skills/design-tela/SKILL.md', '.claude/skills/design-sistema/SKILL.md', '.claude/rules/ui.md']) {
    assert.ok(existe(a, f), f);
  }
  assert.match(ler(a, 'CLAUDE.md'), /## Design e interface/);
  assert.match(ler(a, 'docs/specs/_modelo/spec.md'), /## Interface/);
  const p = forge(a, 'plugins');
  assert.match(p, /npx impeccable install --providers=claude --scope=project --yes/);
  assert.match(p, /npx impeccable hooks on/);
  const d = spawnSync('node', [bin, 'doctor', '--dir', a], { encoding: 'utf8' });
  assert.match(d.stdout, /Skill Impeccable instalada/);
  const c = tmp('sem-design');
  forge(c, 'init', '-y', '--nome', 'api', '--lang', 'go', '--modulos', 'core,engenharia');
  assert.ok(!existe(c, '.claude/agents/designer-ux.md'));
  assert.doesNotMatch(forge(c, 'plugins'), /impeccable/);
});

teste('proteção funciona com caminhos do Windows', () => {
  if (spawnSync('bash', ['--version']).status !== 0) return console.log('  (bash fora do PATH: teste pulado; no Windows rode npm test pelo Git Bash)');
  const hook = path.join(a, '.claude/hooks/proteger-arquivos.sh');
  const roda = (arq) => spawnSync('bash', [hook], { input: JSON.stringify({ tool_input: { file_path: arq } }), env: { ...process.env, CLAUDE_PROJECT_DIR: 'C:\\Users\\eu\\app' }, encoding: 'utf8' }).status;
  assert.equal(roda('C:\\Users\\eu\\app\\.env'), 2);
  assert.equal(roda('C:\\Users\\eu\\app\\web\\.env.local'), 2);
  assert.equal(roda('C:\\Users\\eu\\app\\src\\a.ts'), 0);
});

teste('update traz arquivos novos sem sobrescrever os editados', () => {
  const skill = path.join(a, '.claude/skills/forge/SKILL.md');
  assert.ok(fs.existsSync(skill));
  fs.rmSync(skill);
  fs.writeFileSync(path.join(a, '.claude/skills/commit/SKILL.md'), 'MEU COMMIT');
  const out = forge(a, 'update');
  assert.match(out, /Atualizado de/);
  assert.ok(fs.existsSync(skill));
  assert.equal(ler(a, '.claude/skills/commit/SKILL.md'), 'MEU COMMIT');
  assert.match(ler(a, 'CLAUDE.md'), /## Setup do projeto \(forge\)/);
  assert.ok(JSON.parse(ler(a, '.claude/settings.json')).permissions.allow.includes('Bash(forge doctor)'));
});

teste('recusa módulo desconhecido', () => {
  const r = spawnSync('node', [bin, 'add', 'inexistente', '--dir', b], { encoding: 'utf8' });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /módulo desconhecido/);
});

console.log(`\n${ok} testes passaram. Projeto de exemplo em ${a}`);
