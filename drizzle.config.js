import 'dotenv/config';
import { config } from 'dotenv';

config({ path: '.env.local' });

/** @type { import("drizzle-kit").Config } */
export default {
  schema: './utils/schema.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.NEXT_PUBLIC_DATABASE_URL,
  },
};

