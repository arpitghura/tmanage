import pg from 'pg';
import { env } from './env';

const connectionData = {
  user: env.databaseUser,
  host: env.databaseHost,
  database: env.databaseName,
  password: env.databasePassword,
  port: env.databasePort,
};

export const postgresConfig = new pg.Pool(connectionData);

export async function connectToDB() {
  try {
    console.log('DB connection started');
    await postgresConfig.connect();
    console.log('Postgresql connected');

  } catch (err) {
    console.log(err);
    console.log('DB Not connected');
  }
}
