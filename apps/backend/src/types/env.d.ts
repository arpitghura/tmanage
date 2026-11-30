// src/types/env.d.ts
declare namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production' | 'test';
      PORT?: string;
      DB_ENVIRONMENT?: 'DEV' | 'SIT' | 'PROD';
      DB_HOST?: string;
      DB_PORT?: string;
      DB_USER?: string;
      DB_PASSWORD?: string;
      DB_NAME?: string;
      DATABASE_URL?: string;
      JWT_SECRET_KEY?: string;
      JWT_EXPRIES_IN?: string;
      JWT_COOKIE_EXPIRES_IN?: string;
      BYPASS_TOKEN?: string;
      API_PATH?: string;
      PROJECT_URL?: string;
      FROM_ADDRESS?: string;
      SMTP_HOST?: string;
      SMTP_PORT?: string;
      SMTP_USER?: string;
      SMTP_PASSWORD?: string;
    }
  }
