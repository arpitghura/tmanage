import { env } from './env';

export const ENABLE_ENCRYPTION: boolean = false;
export const REDIS_PORT = 6379;
export const REDIS_KEY_EXPIRY_TIME = 3600 * 24 * 7; // 7 days
export const AMC_KEY = '';
export const ENCRYPTION_SECRET_KEY = '';
export const SALT_ROUNDS = 10;
// Helper code for the API consumer to understand the error and handle is accordingly
export enum StatusCode {
  SUCCESS = '0',
  ERROR = '1',
  FAILURE = '101',
  RETRY = '102',
  INVALID_ACCESS_TOKEN = '103',
  INVALID_ENCRYPTED_INPUT = '104',
  INVALID_TOKEN = '105',
  NOT_FOUND = '106',
  FORBIDDEN = '107',
  BAD_REQUEST = '108',
  NO_DATA = '109',
}

export enum ResponseStatus {
  SUCCESS = 200,
  ALEADY_REPORTED = 208,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  INTERNAL_ERROR = 500,
}

export const SERVER_IPS = {
  DEV: [`http://localhost:${env.port}`, `localhost:${env.port}`, 'http://localhost:4200', 'localhost:4200', 'localhost:3000', 'http://localhost:3000', 'null'],
  SIT: [],
  PROD: [],
};

export enum nonTokenAPIs {
  '/security/saltencryption',
  '/security/encryption',
  '/security/decryption',
  '/token/create',
  '/services/panExistOrNot',
}

export enum cachingAPIs {
  '/security/saltencryption',
}

export const NON_ENCRYPTION_ENDPOINTS = [
  `${env.apiBasePath}/security/encryption`,
  `${env.apiBasePath}/security/decryption`,
  `${env.apiBasePath}/security/saltencryption`,
  `${env.apiBasePath}/token/create`,
  `${env.apiBasePath}/token/validate`
];
