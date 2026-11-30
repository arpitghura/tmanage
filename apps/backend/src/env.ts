import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const parseNumber = (value: string | undefined, fallback: number): number => {
  if (value === undefined || value.trim() === '') return fallback;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const requestedDatabaseEnvironment = process.env.DB_ENVIRONMENT;
const databaseEnvironment = ['DEV', 'SIT', 'PROD'].includes(requestedDatabaseEnvironment ?? '')
  ? (requestedDatabaseEnvironment as 'DEV' | 'SIT' | 'PROD')
  : 'DEV';

export const env = {
  port: parseNumber(process.env.PORT, 4204),
  databaseEnvironment,
  databaseHost: process.env.DB_HOST,
  databasePort: parseNumber(process.env.DB_PORT, 5432),
  databaseUser: process.env.DB_USER,
  databasePassword: process.env.DB_PASSWORD,
  databaseName: process.env.DB_NAME,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET_KEY ?? '',
  jwtExpiresInSeconds: parseNumber(process.env.JWT_EXPRIES_IN, 60 * 60 * 24),
  jwtCookieExpiresInMinutes: parseNumber(process.env.JWT_COOKIE_EXPIRES_IN, 60 * 24),
  bypassToken: process.env.BYPASS_TOKEN ?? '',
  apiBasePath: process.env.API_PATH ?? '/api/v1',
  projectUrl: process.env.PROJECT_URL,
  fromAddress: process.env.FROM_ADDRESS,
  smtpHost: process.env.SMTP_HOST,
  smtpPort: parseNumber(process.env.SMTP_PORT, 465),
  smtpUser: process.env.SMTP_USER,
  smtpPassword: process.env.SMTP_PASSWORD,
  smtpCC: process.env.SMTP_CC,
  smtpBCC: process.env.SMTP_BCC,
};
