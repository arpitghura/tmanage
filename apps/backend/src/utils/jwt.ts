import jwt from "jsonwebtoken";
import { env } from '../env';

export function verifyJWT(token: string) {
  try {
    return jwt.verify(token, env.jwtSecret);
  } catch (error) {
    return null;
  }
}

export function signJWT(payload: any, options?: jwt.SignOptions) {
  return jwt.sign(payload, env.jwtSecret, options);
}
