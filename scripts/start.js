#!/usr/bin/env node

const { execSync, spawn } = require('child_process');
const https = require('https');
const fs = require('fs');
const path = require('path');

const MIRRORS = [
  'https://registry.npmjs.org',
  'https://registry.npmmirror.com',
  'https://registry.yarnpkg.com',
];

const c = {
  reset: '\x1b[0m', green: '\x1b[32m', yellow: '\x1b[33m',
  red: '\x1b[31m', cyan: '\x1b[36m', bold: '\x1b[1m',
};

const log  = (msg, color = 'reset') => console.log(`${c[color]}${msg}${c.reset}`);
const step = (msg) => console.log(`\n${c.bold}${c.cyan}▶ ${msg}${c.reset}`);
const ok   = (msg) => log(`  ✓ ${msg}`, 'green');
const warn = (msg) => log(`  ⚠ ${msg}`, 'yellow');
const fail = (msg) => log(`  ✗ ${msg}`, 'red');
const run  = (cmd) => { try { return execSync(cmd, { stdio: 'pipe', encoding: 'utf8' }).trim(); } catch { return null; } };

function checkUrl(url, ms = 4000) {
  return new Promise(resolve => {
    const req = https.get(url, { timeout: ms }, res => { resolve(res.statusCode < 500); req.destroy(); });
    req.on('error', () => resolve(false));
    req.on('timeout', () => { req.destroy(); resolve(false); });
  });
}

function modulesExist() {
  const nm = path.join(process.cwd(), 'node_modules');
  try { return fs.existsSync(nm) && fs.readdirSync(nm).length > 0; } catch { return false; }
}

async function findWorkingRegistry() {
  step('Checking npm registries...');
  for (const mirror of MIRRORS) {
    process.stdout.write(`  Testing ${mirror} ... `);
    const reachable = await checkUrl(mirror + '/react');
    if (reachable) { console.log(`${c.green}OK${c.reset}`); return mirror; }
    else console.log(`${c.red}blocked${c.reset}`);
  }
  return null;
}

async function main() {
  console.log('\n' + '='.repeat(50));
  log('  React Native Universal Template', 'bold');
  log('  Smart Start Script', 'cyan');
  console.log('='.repeat(50));

  // Fix PowerShell execution policy on Windows
  if (process.platform === 'win32') {
    step('Checking PowerShell execution policy...');
    const policy = run('powershell -Command "Get-ExecutionPolicy -Scope CurrentUser"');
    if (policy && policy.toLowerCase() === 'restricted') {
      run('powershell -Command "Set-ExecutionPolicy RemoteSigned -Scope CurrentUser -Force"');
      ok('Execution policy fixed');
    } else {
      ok(`Execution policy: ${policy || 'OK'}`);
    }
  }

  // Find working registry
  const registry = await findWorkingRegistry();

  if (!registry) {
    fail('All npm registries are blocked!');
    warn('Try: connect VPN or use mobile hotspot');
    if (!modulesExist()) process.exit(1);
    warn('node_modules found — trying to start anyway...');
  } else {
    if (registry !== 'https://registry.npmjs.org') {
      run(`npm config set registry ${registry}`);
      ok(`Using mirror: ${registry}`);
    }
    // Disable strict-ssl if main registry is blocked (SSL inspection)
    const mainBlocked = !(await checkUrl('https://registry.npmjs.org/react'));
    if (mainBlocked) {
      run('npm config set strict-ssl false');
      warn('SSL inspection detected — disabled strict-ssl');
    }
    if (!modulesExist()) {
      step('Installing dependencies...');
      execSync(`npm install --registry ${registry} --prefer-offline --no-audit --no-fund`, { stdio: 'inherit' });
    } else {
      step('Installing dependencies...');
      ok('node_modules already exists — skipping');
    }
  }

  // Pick best start mode
  step('Determining best start mode...');
  const expoReachable = await checkUrl('https://exp.host');
  let startCmd = 'npx expo start --web';

  if (expoReachable) {
    const hasTunnel = run('npx @expo/ngrok --version');
    if (hasTunnel) {
      startCmd = 'npx expo start --tunnel';
      ok('Using tunnel mode (phone + web)');
    } else {
      startCmd = 'npx expo start';
      ok('Using LAN mode — press "s" in Expo to switch to tunnel if phone does not connect');
    }
  } else {
    warn('Expo servers not reachable — using web mode (browser only)');
  }

  console.log('\n' + '─'.repeat(50));
  log(`  Command: ${startCmd}`, 'cyan');
  console.log('─'.repeat(50) + '\n');

  const [cmd, ...args] = startCmd.split(' ');
  const child = spawn(cmd, args, { stdio: 'inherit', shell: true });
  child.on('exit', code => process.exit(code ?? 0));
}

main().catch(err => { fail(err.message); process.exit(1); });
