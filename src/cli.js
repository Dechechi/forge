import { parseArgs } from 'node:util';
import readline from 'node:readline';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import * as F from './core.js';

const VERSAO = F.readJSON(path.join(F.ROOT, 'package.json'), {}).version;
const tty = process.stdout.isTTY;
const cor = (c) => (s) => (tty ? `\x1b[${c}m${s}\x1b[0m` : s);
const negrito = cor(1);
const verde = cor(32);
const vermelho = cor(31);
const cinza = cor(90);
const amarelo = cor(33);

const AJUDA = `${negrito('forge')} monta o seu setup do Claude Code em qualquer projeto

${negrito('Uso')}
  forge init [opções]          Instala o setup no projeto
  forge add <módulo...>        Adiciona módulos a um projeto já iniciado
  forge lang <linguagem>       Define a linguagem e gera engenheiro, rules e comandos
  forge list                   Lista módulos e linguagens
  forge plugins [--instalar]   Mostra (ou instala) os plugins recomendados
  forge doctor                 Confere se está tudo funcionando
  forge update                 Aplica novidades do forge sem sobrescrever seus arquivos

${negrito('Opções')}
  -y, --yes            Sem perguntas, usa os padrões
  --nome <nome>        Nome do projeto
  --lang <id>          typescript | python | go | rust | sugerir
  --modulos <lista>    completo, ou ex.: core,spec-driven,arquitetura
  --force              Sobrescreve arquivos que já existem
  --dir <pasta>        Pasta do projeto (padrão: a atual)

${negrito('Exemplos')}
  npx github:seu-usuario/forge init
  forge init -y --lang typescript --modulos completo
  forge add negocio autopilot
  forge lang python
`;

export async function main(argv) {
  const { values: o, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      yes: { type: 'boolean', short: 'y' },
      force: { type: 'boolean' },
      nome: { type: 'string' },
      lang: { type: 'string' },
      modulos: { type: 'string' },
      dir: { type: 'string' },
      instalar: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  const [cmd, ...args] = positionals;
  const dir = path.resolve(o.dir || process.cwd());
  if (o.help || !cmd || cmd === 'help') return console.log(AJUDA);
  if (cmd === 'init') return init(dir, o);
  if (cmd === 'add') return add(dir, args, o);
  if (cmd === 'lang') return lang(dir, args[0], o);
  if (cmd === 'list') return list(dir);
  if (cmd === 'plugins') return plugins(dir, o);
  if (cmd === 'doctor') return doctor(dir);
  if (cmd === 'update') return update(dir);
  throw new Error(`comando desconhecido: ${cmd}. Veja "forge --help".`);
}

function criarLeitor() {
  const rl = readline.createInterface({ input: process.stdin, terminal: false });
  const fila = [];
  const esperando = [];
  let fechado = false;
  rl.on('line', (l) => {
    const w = esperando.shift();
    if (w) w(l);
    else fila.push(l);
  });
  rl.on('close', () => {
    fechado = true;
    while (esperando.length) esperando.shift()('');
  });
  return {
    async question(texto) {
      process.stdout.write(texto);
      const r = await new Promise((res) => {
        if (fila.length) return res(fila.shift());
        if (fechado) return res('');
        esperando.push(res);
      });
      if (!process.stdin.isTTY) process.stdout.write(`${r}\n`);
      return r;
    },
    close: () => rl.close(),
  };
}

async function perguntar(rl, texto, padrao) {
  const r = (await rl.question(`${texto}${padrao ? cinza(` (${padrao})`) : ''}: `)).trim();
  return r || padrao || '';
}

async function init(dir, o) {
  if (F.readManifest(dir) && !o.force) {
    throw new Error('este projeto já foi iniciado. Use "forge add <módulo>" ou "forge init --force".');
  }
  const langs = F.listLangs();
  const mods = F.listModules();
  let nome = o.nome || path.basename(dir);
  let langId = o.lang;
  let modulos = o.modulos;

  if (!o.yes) {
    const rl = criarLeitor();
    console.log(`\n${negrito('forge')} vai montar o setup do Claude Code em ${cinza(dir)}\n`);
    nome = o.nome || (await perguntar(rl, 'Nome do projeto', nome));
    if (!langId) {
      console.log(`\n${negrito('Linguagem principal')}`);
      langs.forEach((l, i) => console.log(`  ${i + 1}) ${l.nome}`));
      console.log(`  s) Ainda não sei: o Claude sugere no /kickoff`);
      const r = await perguntar(rl, 'Escolha', 's');
      langId = r === 's' ? 'sugerir' : langs[Number(r) - 1]?.id || r;
    }
    if (!modulos) {
      console.log(`\n${negrito('Módulos')}`);
      mods.forEach((m, i) => console.log(`  ${i + 1}) ${m.id.padEnd(12)} ${cinza(m.descricao)}`));
      const r = await perguntar(rl, 'Números separados por vírgula, ou "completo"', 'completo');
      modulos = r === 'completo' ? 'completo' : r.split(',').map((x) => mods[Number(x.trim()) - 1]?.id || x.trim()).join(',');
    }
    rl.close();
  }

  const manifest = {
    forge: VERSAO,
    projeto: nome,
    linguagem: langId && langId !== 'sugerir' ? F.getLang(langId).id : 'a-definir',
    modulos: [],
    criado_em: F.hoje(),
  };
  const escolhidos = F.resolveModules((modulos || 'completo').split(',').map((s) => s.trim()).filter(Boolean));
  const r = F.install(dir, manifest, escolhidos, { force: o.force });
  resumo(r, manifest);
  proximos(manifest);
}

async function add(dir, nomes, o) {
  const manifest = F.readManifest(dir);
  if (!manifest) throw new Error('rode "forge init" antes.');
  if (!nomes.length) throw new Error('diga quais módulos: forge add negocio autopilot');
  const novos = F.resolveModules(nomes).filter((m) => !manifest.modulos.includes(m.id) || o.force);
  if (!novos.length) return console.log('Esses módulos já estão instalados.');
  const r = F.install(dir, manifest, novos, { force: o.force });
  resumo(r, manifest);
}

async function lang(dir, id, o) {
  const manifest = F.readManifest(dir);
  if (!manifest) throw new Error('rode "forge init" antes.');
  if (!id) throw new Error(`diga a linguagem: ${F.listLangs().map((l) => l.id).join(', ')}`);
  manifest.linguagem = F.getLang(id).id;
  const instalados = F.listModules().filter((m) => manifest.modulos.includes(m.id));
  const r = F.install(dir, manifest, instalados, { force: o.force });
  resumo(r, manifest);
  console.log(`\nComandos em ${cinza('.claude/forge/comandos.sh')}. Rode ${negrito('forge plugins')} para o language server.`);
}

async function update(dir) {
  const manifest = F.readManifest(dir);
  if (!manifest) throw new Error('rode "forge init" antes.');
  const antes = manifest.forge;
  manifest.forge = VERSAO;
  const instalados = F.listModules().filter((m) => manifest.modulos.includes(m.id));
  const r = F.install(dir, manifest, instalados);
  resumo(r, manifest);
  console.log(`\nAtualizado de ${antes || '?'} para ${VERSAO}. Arquivos que você já tinha foram mantidos; o bloco do forge no CLAUDE.md e o settings.json foram refeitos por mesclagem.`);
  console.log(`Reinicie o Claude Code (saia e rode ${negrito('claude')} de novo) para carregar as mudanças.\n`);
}

function resumo(r, manifest) {
  console.log(`\n${verde('✔')} ${negrito(manifest.projeto)}: ${manifest.modulos.join(', ')}`);
  console.log(`  Linguagem: ${r.lang ? r.lang.nome : amarelo('a definir')}`);
  console.log(`  ${r.criados.length} arquivos criados`);
  if (r.pulados.length) {
    console.log(`  ${r.pulados.length} já existiam e foram mantidos ${cinza('(use --force para sobrescrever)')}`);
    r.pulados.slice(0, 8).forEach((f) => console.log(cinza(`    · ${f}`)));
    if (r.pulados.length > 8) console.log(cinza(`    · e mais ${r.pulados.length - 8}`));
  }
  if (r.pendentes.length) {
    console.log(`  ${amarelo(`${r.pendentes.length} arquivos aguardam a linguagem`)} ${cinza('(forge lang <id> ou /kickoff)')}`);
  }
}

function proximos(manifest) {
  console.log(`\n${negrito('Próximos passos')}`);
  console.log(`  1. ${negrito('forge doctor')}               confere dependências e hooks`);
  console.log(`  2. ${negrito('forge plugins --instalar')}   instala os plugins recomendados`);
  const kick = manifest.linguagem === 'a-definir' || manifest.modulos.includes('kickoff');
  console.log(`  3. ${negrito('claude')} e, no chat, ${negrito(kick ? '/kickoff' : '/spec <sua ideia>')} ${cinza('(ou /forge para ver o próximo passo)')}`);
  console.log(`  4. Revise e commite: git add -A && git commit -m "chore: setup do Claude Code (forge)"\n`);
}

function list(dir) {
  const manifest = F.readManifest(dir);
  const inst = new Set(manifest?.modulos || []);
  console.log(`\n${negrito('Módulos')}`);
  for (const m of F.listModules()) {
    const marca = inst.has(m.id) ? verde('●') : cinza('○');
    const req = m.requer?.length ? cinza(` requer ${m.requer.join(', ')}`) : '';
    console.log(`  ${marca} ${m.id.padEnd(12)} ${m.descricao}${req}`);
  }
  console.log(`\n${negrito('Linguagens')}`);
  for (const l of F.listLangs()) {
    const marca = manifest?.linguagem === l.id ? verde('●') : cinza('○');
    console.log(`  ${marca} ${l.id.padEnd(12)} ${l.nome}`);
  }
  console.log('');
}

function plugins(dir, o) {
  const manifest = F.readManifest(dir);
  if (!manifest) throw new Error('rode "forge init" antes.');
  const lista = F.pluginsRecomendados(manifest);
  if (!lista.length) return console.log('Nenhum plugin recomendado para os módulos instalados.');
  console.log(`\n${negrito('Plugins e instalações recomendados')}`);
  for (const p of lista) {
    if (p.cmd) {
      console.log(`  ${negrito(p.cmd)} ${cinza(`(${p.origem})`)}\n    ${p.porque}`);
      continue;
    }
    console.log(`  ${negrito(p.nome)} ${cinza(`(${p.origem})`)}\n    ${p.porque}`);
    if (p.marketplace) console.log(cinza(`    claude plugin marketplace add ${p.marketplace}`));
    console.log(cinza(`    claude plugin install ${p.nome} --scope project`));
    if (p.requer) console.log(amarelo(`    requer: ${p.requer}`));
  }
  if (!o.instalar) return console.log(`\nRode ${negrito('forge plugins --instalar')} para instalar todos.\n`);
  const run = (args) => spawnSync('claude', args, { stdio: 'inherit', cwd: dir }).status === 0;
  for (const p of lista) {
    if (p.cmd) {
      const ok = spawnSync(p.cmd, { shell: true, stdio: 'inherit', cwd: dir }).status === 0;
      console.log(ok ? verde(`✔ ${p.cmd}`) : vermelho(`✖ ${p.cmd}`));
      continue;
    }
    if (p.marketplace) run(['plugin', 'marketplace', 'add', p.marketplace]);
    console.log(run(['plugin', 'install', p.nome, '--scope', 'project']) ? verde(`✔ ${p.nome}`) : vermelho(`✖ ${p.nome}`));
  }
}

function doctor(dir) {
  const checks = F.doctor(dir);
  console.log('');
  for (const c of checks) {
    console.log(`${c.ok ? verde('✔') : vermelho('✖')} ${c.msg}`);
    if (!c.ok && c.dica) console.log(cinza(`    ${c.dica}`));
  }
  const falhas = checks.filter((c) => !c.ok).length;
  console.log(falhas ? `\n${amarelo(`${falhas} ponto(s) para resolver.`)}\n` : `\n${verde('Tudo certo.')}\n`);
  process.exitCode = falhas ? 1 : 0;
}
