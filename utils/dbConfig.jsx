import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';
import 'dotenv/config';
const sql = neon(process.env.NEXT_PUBLIC_DATABASE_URL);
export const db = drizzle(sql, { schema });

// import { neon } from '@neondatabase/serverless';
// import { drizzle } from 'drizzle-orm/neon-http';
// import * as schema from './schema';

// if (!process.env.DATABASE_URL) {
//   throw new Error('No DATABASE_URL provided in .env.local');
// }

// const sql = neon(process.env.DATABASE_URL);
// export const db = drizzle(sql, { schema });
