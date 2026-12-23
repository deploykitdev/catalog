// Starts Actual, but never without a password.
//
// Until Actual has a password, whoever opens the site first chooses it. So this runs the server where
// only this container can reach it, sets the generated password through the server's own setup request,
// and only then starts it for everyone. A password that was chosen later is left as it is.
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const password = process.env.PASSWORD;
delete process.env.PASSWORD;

const PORT = '5007';

const setup = spawn(process.execPath, ['/app/app.js'], {
  env: { ...process.env, ACTUAL_HOSTNAME: '127.0.0.1', ACTUAL_PORT: PORT },
  stdio: 'inherit',
});
const stopped = new Promise(resolve => setup.once('exit', resolve));

async function request(path, body) {
  const response = await fetch(`http://127.0.0.1:${PORT}/account${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const { status, reason, data } = await response.json();
  if (status !== 'ok') {
    throw new Error(`The password could not be set, so Actual is not started: ${reason}`);
  }
  return data;
}

async function isRunning() {
  try {
    await fetch(`http://127.0.0.1:${PORT}/health`);
    return true;
  } catch {
    return false;
  }
}

try {
  while (!(await isRunning())) {
    if (setup.exitCode !== null || setup.signalCode !== null) {
      throw new Error('Actual stopped before its password could be checked.');
    }
    await sleep(200);
  }

  if (!(await request('/needs-bootstrap')).bootstrapped) {
    // Setting the password also logs in, and that session would never end.
    const { token } = await request('/bootstrap', { password });
    await request('/logout', { token });
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

setup.kill();
await stopped;

if (!process.exitCode) {
  await import('/app/app.js');
}
