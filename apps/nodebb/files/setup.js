// Runs before every start of the forum. It sets up a new forum, leaves an existing one
// alone, and after an update takes over the packages of the new version.
const fs = require('fs');
const { execFileSync } = require('child_process');

const app = '/usr/src/app';
const { Client } = require(`${app}/node_modules/pg`);
const config = '/opt/config';
const started = `${config}/setup-started`;
const env = process.env;

async function prepareForum() {
	const db = new Client({
		host: env.NODEBB_DB_HOST,
		port: env.NODEBB_DB_PORT,
		database: env.NODEBB_DB_NAME,
		user: env.NODEBB_DB_USER,
		password: env.NODEBB_DB_PASSWORD,
	});
	await db.connect();

	const { rows: [table] } = await db.query("SELECT to_regclass('legacy_object') AS found");
	const { rowCount: filled } = table.found ? await db.query('SELECT FROM legacy_object LIMIT 1') : { rowCount: 0 };

	if (filled) {
		// NodeBB can't continue a setup that was cut off, so that one starts over. The marker
		// says a setup found an empty database here and never finished. If an account is older
		// than the marker, a backup was restored since, and the forum stays.
		let interrupted = fs.existsSync(started);
		if (interrupted) {
			const { rows: [oldest] } = await db.query("SELECT min(score) AS joined FROM legacy_zset WHERE _key = 'users:joindate'");
			interrupted = oldest.joined === null || Number(oldest.joined) >= fs.statSync(started).mtimeMs;
		}
		if (!interrupted) {
			console.log('The database already has a forum');
			await db.end();
			fs.rmSync(started, { force: true });
			return;
		}
		console.log('The first setup was interrupted, starting it over');
		await db.query('TRUNCATE legacy_object CASCADE');
	}
	await db.end();

	fs.writeFileSync(started, '');
	const settings = JSON.stringify({ submitPluginUsage: 'no' });
	execFileSync('./nodebb', ['setup', '--skip-build', '--config=/tmp/config.json', settings], { cwd: app, stdio: 'inherit' });
	fs.rmSync(started);
}

function updatePackages() {
	if (!fs.existsSync(`${config}/package.json`)) return;

	const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
	const kept = read(`${config}/package.json`);
	const image = read(`${app}/package.json`);
	if (kept.version === image.version) return;

	// NodeBB would update its own packages, and leave the ones those need at their old
	// versions. So take the image's list, and add the plugins somebody installed.
	const { pluginNamePattern } = require(`${app}/src/constants`);
	const plugins = Object.entries(kept.dependencies).filter(([name]) => pluginNamePattern.test(name));
	image.dependencies = { ...Object.fromEntries(plugins), ...image.dependencies };

	console.log(`Updating the packages from ${kept.version} to ${image.version}`);
	fs.rmSync(`${config}/package-lock.json`, { force: true });
	fs.writeFileSync(`${config}/package.json`, JSON.stringify(image, null, 4));
}

prepareForum().then(updatePackages);
