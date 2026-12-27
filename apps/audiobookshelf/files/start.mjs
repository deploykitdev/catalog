// Starts Audiobookshelf, but never without its first account and libraries.
//
// Until there is an account, whoever opens the site first chooses the admin's name and password. And
// a library in a folder that isn't a volume loses its books with the next deploy. So before the first
// start, this runs the server where only this container can reach it, and makes both through the
// server's own API: the account "root" with the generated password, and a library in each volume.
//
// All of that goes into a draft of the database, which moves into place once it is complete. A first
// start that was interrupted begins again with a new draft, and a database in place is never changed.
import { spawn } from 'node:child_process';
import { existsSync, renameSync, rmSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const SERVER = '/app/dist-server/index.js';
const PORT = '3333';
const CONFIG = '/config';
const DRAFT = '/config/first-start';
const DATABASE = 'absdatabase.sqlite';

const LIBRARIES = [
  { name: 'Audiobooks', mediaType: 'book', provider: 'google', folders: [{ fullPath: '/audiobooks' }] },
  { name: 'Podcasts', mediaType: 'podcast', provider: 'itunes', folders: [{ fullPath: '/podcasts' }] },
];

const password = process.env.ROOT_PASSWORD;
delete process.env.ROOT_PASSWORD;

async function post(path, body, headers) {
  const response = await fetch(`http://127.0.0.1:${PORT}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Audiobookshelf is not started, because its first start failed at ${path}: ${response.status}`);
  }
  return response;
}

async function isRunning() {
  try {
    return (await fetch(`http://127.0.0.1:${PORT}/healthcheck`)).ok;
  } catch {
    return false;
  }
}

async function makeDatabase() {
  rmSync(DRAFT, { recursive: true, force: true });

  const server = spawn(process.execPath, [SERVER], {
    env: { ...process.env, CONFIG_PATH: DRAFT, HOST: '127.0.0.1', PORT },
    stdio: 'inherit',
  });
  const stopped = new Promise(resolve => server.once('exit', resolve));

  try {
    while (!(await isRunning())) {
      if (server.exitCode !== null || server.signalCode !== null) {
        throw new Error('Audiobookshelf stopped before its first account could be made.');
      }
      await sleep(200);
    }

    await post('/init', { newRoot: { username: 'root', password } });
    const login = await post('/login', { username: 'root', password }, { 'X-Return-Tokens': 'true' });
    const { user } = await login.json();
    for (const library of LIBRARIES) {
      await post('/api/libraries', library, { Authorization: `Bearer ${user.accessToken}` });
    }
    await post('/logout', {}, { 'X-Refresh-Token': user.refreshToken });
  } finally {
    server.kill('SIGINT');
    await stopped;
  }

  // SQLite keeps this file only while a change is unfinished.
  if (existsSync(`${DRAFT}/${DATABASE}-journal`)) {
    throw new Error('Audiobookshelf stopped before its database was complete.');
  }
  // The server also keeps the steps to undo its updates here. The database comes last, as it ends the first start.
  rmSync(`${CONFIG}/migrations`, { recursive: true, force: true });
  renameSync(`${DRAFT}/migrations`, `${CONFIG}/migrations`);
  renameSync(`${DRAFT}/${DATABASE}`, `${CONFIG}/${DATABASE}`);
  rmSync(DRAFT, { recursive: true });
}

if (!existsSync(`${CONFIG}/${DATABASE}`)) {
  await makeDatabase();
}

await import(SERVER);
