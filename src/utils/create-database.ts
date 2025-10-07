import { Client } from 'pg';
import * as dotenv from 'dotenv';
import { QueryResult } from 'pg';

dotenv.config();

export async function ensureDatabaseExists() {
    const dbName = process.env.DB_NAME;
    const client = new Client({
        host: process.env.DB_HOST,
        port: parseInt(process.env.DB_PORT || '5432'),
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: 'postgres',
    });

    try {
        await client.connect();

        // Check if DB exists
        const result: QueryResult = await client.query(
            `SELECT 1 FROM pg_database WHERE datname = $1`,
            [dbName],
        );

        if (result.rowCount === 0) {
            // Database does not exist, create it
            console.log(`Database "${dbName}" not found. Creating...`);
            await client.query(`CREATE DATABASE "${dbName}"`);
            console.log(`Database "${dbName}" created successfully.`);
        } else {
            console.log(`Database "${dbName}" already exists.`);
        }

        await client.end();
    } catch (error) {
        if (error instanceof Error) {
            console.error('Error checking/creating database:', error.message);
        } else {
            console.error('Unexpected error:', error);
        }
        process.exit(1);
    }

}
