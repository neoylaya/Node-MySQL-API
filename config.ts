import fs from 'fs';
import path from 'path';

// Local development reads config.json (gitignored, see README).
// Hosted deployments set environment variables instead; any variable that is
// set overrides the matching config.json value.
const file = path.resolve(__dirname, 'config.json');
const local: any = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
const env = process.env;

const smtpConfigured = !!(env.SMTP_HOST || local.smtpOptions?.host);

// Cloud MySQL hosts (Aiven, TiDB, etc.) require TLS: set DB_SSL=true, and
// DB_CA to the provider's CA certificate (PEM) to verify the server.
const ssl = env.DB_SSL === 'true'
    ? (env.DB_CA ? { ca: env.DB_CA } : { rejectUnauthorized: false })
    : undefined;

const config = {
    database: {
        host: env.DB_HOST || local.database?.host || 'localhost',
        port: Number(env.DB_PORT || local.database?.port || 3306),
        user: env.DB_USER || local.database?.user || 'root',
        password: env.DB_PASSWORD ?? local.database?.password ?? '',
        database: env.DB_NAME || local.database?.database || 'node_mysql_api',
        ssl
    },
    secret: env.JWT_SECRET || local.secret || '',
    emailFrom: env.EMAIL_FROM || local.emailFrom || 'no-reply@example.com',
    smtpOptions: smtpConfigured
        ? {
            host: env.SMTP_HOST || local.smtpOptions?.host,
            port: Number(env.SMTP_PORT || local.smtpOptions?.port || 587),
            auth: {
                user: env.SMTP_USER || local.smtpOptions?.auth?.user,
                pass: env.SMTP_PASS || local.smtpOptions?.auth?.pass
            }
        }
        : null,
    // Public demo: new accounts are verified right away so visitors can try the
    // API from Swagger without a real inbox. Leave unset for normal behaviour.
    demoAutoVerify: env.DEMO_AUTO_VERIFY === 'true'
};

if (!config.secret) {
    throw new Error('JWT secret missing: set JWT_SECRET or "secret" in config.json');
}

export default config;
