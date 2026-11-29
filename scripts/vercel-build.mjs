import { execSync } from 'node:child_process';

function run(command, env = process.env) {
  console.log(`[vercel-build] $ ${command}`);
  execSync(command, { stdio: 'inherit', env });
}

// 1. Gerar Prisma Client para o runtime da Vercel
run('npx prisma generate');

// 2. Compilar TypeScript para dist/
run('npx tsc');

// 3. Sincronizar schema no Prisma Postgres automaticamente na Vercel (quando variável estiver conectada)
const isVercel = process.env.VERCEL === '1' || Boolean(process.env.VERCEL_ENV);
const rawDbUrl = process.env.DATABASE_URL || '';
const directPostgresUrl =
  rawDbUrl.startsWith('prisma+postgres://') && process.env.POSTGRES_URL
    ? process.env.POSTGRES_URL
    : rawDbUrl || process.env.POSTGRES_URL || '';

if (isVercel && (directPostgresUrl.startsWith('postgres://') || directPostgresUrl.startsWith('postgresql://'))) {
  console.log('[vercel-build] Sincronizando schema Prisma com o banco PostgreSQL na Vercel...');
  run('npx prisma db push --skip-generate', {
    ...process.env,
    DATABASE_URL: directPostgresUrl,
  });
} else if (isVercel) {
  console.warn(
    '[vercel-build] Aviso: DATABASE_URL/POSTGRES_URL (postgres://) não detectada neste build. Conecte o Prisma Postgres na aba Storage da Vercel e faça Redeploy para criar as tabelas.'
  );
}
