// Runs on every deploy, after the migrations. Hoppscotch keeps its settings in
// the database and has no variables for these, so this writes them there.
const app = '/dist/backend/dist/src';
const { PrismaService } = require(`${app}/prisma/prisma.service`);
const { getDefaultInfraConfigs, getMissingInfraConfigEntries, disconnectSharedPrismaInstance } =
  require(`${app}/infra-config/helper`);
const { encrypt } = require(`${app}/utils`);

const { ADMIN_EMAIL, SMTP_HOST, SMTP_PORT, SMTP_ENCRYPTION, SMTP_USER, SMTP_PASSWORD, SMTP_FROM } = process.env;

async function setup(db) {
  if (SMTP_HOST && !SMTP_FROM) throw new Error('Fill in the sender too, or leave the SMTP server empty.');
  if (!SMTP_USER !== !SMTP_PASSWORD) throw new Error('Fill in both the SMTP user and the password, or neither.');

  const defaults = await getDefaultInfraConfigs();
  await db.infraConfig.createMany({ data: await getMissingInfraConfigEntries(defaults) });

  const save = async (settings) => {
    for (const [name, value] of Object.entries(settings)) {
      const { isEncrypted } = defaults.find((row) => row.name === name);
      await db.infraConfig.update({ where: { name }, data: { value: isEncrypted ? encrypt(value) : value } });
    }
  };

  // The person who installed this is an admin, and signs in with a link sent to this address.
  const user = await db.user.findFirst({ where: { email: { equals: ADMIN_EMAIL, mode: 'insensitive' } } });
  if (user) {
    await db.user.update({ where: { uid: user.uid }, data: { isAdmin: true } });
  } else {
    await db.user.create({
      data: {
        email: ADMIN_EMAIL,
        isAdmin: true,
        providerAccounts: { create: { provider: 'magic', providerAccountId: ADMIN_EMAIL } },
      },
    });
  }

  // With an account there, this closes the setup page that anybody could use.
  await save({ ONBOARDING_COMPLETED: 'true' });

  if (!SMTP_HOST) return;
  await save({
    MAILER_SMTP_ENABLE: 'true',
    MAILER_USE_CUSTOM_CONFIGS: 'true',
    MAILER_SMTP_HOST: SMTP_HOST,
    MAILER_SMTP_PORT: SMTP_PORT,
    MAILER_SMTP_SECURE: String(SMTP_ENCRYPTION === 'tls'),
    MAILER_SMTP_IGNORE_TLS: String(SMTP_ENCRYPTION === 'none'),
    MAILER_TLS_REJECT_UNAUTHORIZED: 'true',
    MAILER_SMTP_AUTH_TYPE: 'login',
    MAILER_SMTP_USER: SMTP_USER ?? '',
    MAILER_SMTP_PASSWORD: SMTP_PASSWORD ?? '',
    MAILER_ADDRESS_FROM: SMTP_FROM,
  });

  // An admin may have chosen other ways to sign in since, so only fill in an empty list.
  const providers = await db.infraConfig.findUnique({ where: { name: 'VITE_ALLOWED_AUTH_PROVIDERS' } });
  if (!providers.value) await save({ VITE_ALLOWED_AUTH_PROVIDERS: 'EMAIL' });
}

const db = new PrismaService();
setup(db)
  .then(() => console.log('Hoppscotch is set up.'))
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.onModuleDestroy();
    await disconnectSharedPrismaInstance();
  });
